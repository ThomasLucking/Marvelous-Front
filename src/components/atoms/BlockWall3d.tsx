import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import {
  WALL_AMBIENT,
  WALL_BLOCK_DEPTH,
  WALL_CALM_GLIDE_RATE,
  WALL_CALM_TICK_MS,
  WALL_CAMERA_DIR,
  WALL_CAMERA_DISTANCE,
  WALL_COLOUR_SPAN,
  WALL_COLS,
  WALL_DEPTH_STEPS,
  WALL_EDGE_WIDTH,
  WALL_GLIDE_RATE,
  WALL_GLOW_FADE_RATE,
  WALL_KEY,
  WALL_KEY_DIR,
  WALL_POP,
  WALL_POP_HOLD_MS,
  WALL_POP_RATE,
  WALL_POP_RETURN_RATE,
  WALL_ROWS,
  WALL_SHADOW_MAP,
  WALL_SHADOW_SPAN,
  WALL_STEP,
  WALL_SWAY_DEG,
  WALL_SWAY_PERIOD_MS,
  WALL_TILT_DEG,
  WALL_TILT_RATE,
  WALL_VIEW_CELLS,
} from "@/constants/blockWall";
import { SHAPE_COLOR } from "@/constants/fallingBlocks";
import { cellNeighbours, stepWall, tileWall } from "@/lib/blockWall";
import { motionMs } from "@/lib/motionTokens";

/**
 * The Block wall (specs/3d/01, ADR 0004): the seven pieces tiled into a 3D
 * wall of Clay, seen from an orthographic, isometric-style camera.
 * - Each --motion-fall tick moves a piece's depth one Step; every frame the
 *   drawn piece glides after it (ease-out). While it glides it shows its
 *   --color-shape-N colour, fading back to Clay as it arrives.
 * - Clay is --color-paper, so a resting piece's front matches the page
 *   background; outlines are --color-ink, drawn in the shader (outlinePieces): outer edges and inner
 *   creases, not the lines between a piece's own cubes. The key light casts
 *   shadows. Every token is re-read when the Theme changes.
 * - The camera Sways around the wall; on hover devices it also follows the
 *   pointer: cursor right → camera right, cursor up → camera up.
 * - Runs only while on screen and the tab is visible.
 * - Reduced motion: one still Clay wall, no glide, Sway or tilt.
 * - interactive (opt-in): the wall runs calmer (slower steps and glide), and
 *   clicking a piece pops it out towards the viewer like a piano key, lit in
 *   its Piece colour; it holds, then sinks back and fades to Clay.
 *   Reduced motion: a click toggles the colour only, no pop.
 */
export function BlockWall3d({
  label,
  interactive = false,
}: {
  label: string;
  /** Calmer wall; clicking a piece pops it out and lights it. */
  interactive?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    } catch {
      return; // No WebGL: the canvas stays Paper, its label still reads.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const wall = tileWall(WALL_COLS, WALL_ROWS);
    const token = (name: string) => getComputedStyle(canvas).getPropertyValue(name).trim();

    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, WALL_AMBIENT));
    const key = new THREE.DirectionalLight(0xffffff, WALL_KEY);
    key.position.set(...WALL_KEY_DIR).normalize().multiplyScalar(50);
    key.castShadow = true;
    key.shadow.mapSize.set(WALL_SHADOW_MAP, WALL_SHADOW_MAP);
    Object.assign(key.shadow.camera, {
      left: -WALL_SHADOW_SPAN,
      right: WALL_SHADOW_SPAN,
      top: WALL_SHADOW_SPAN,
      bottom: -WALL_SHADOW_SPAN,
      near: 1,
      far: 120,
    });
    key.shadow.bias = -0.001;
    key.shadow.normalBias = 0.05;
    scene.add(key);

    // Behind the wall: Paper. Holes are filled (below), so it only shows if a
    // view ever reaches past the wall's edge.
    const back = new THREE.Mesh(
      new THREE.PlaneGeometry(WALL_COLS * 2, WALL_ROWS * 2),
      new THREE.MeshBasicMaterial(),
    );
    back.position.z = -WALL_BLOCK_DEPTH - 1;
    back.receiveShadow = true;
    scene.add(back);

    // One cube per piece cell, then one per hole: a hole gets a lone cube set
    // back at the deepest level, so the wall never shows what is behind it.
    const cellCount = wall.pieces.length * 4 + wall.holes.length;
    const edgeColor = { value: new THREE.Color() };
    const blocks = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, WALL_BLOCK_DEPTH),
      outlinePieces(new THREE.MeshLambertMaterial(), edgeColor),
      cellCount,
    );
    // Per cube: which neighbours are in the same piece (sides, then diagonals).
    // Hole cubes keep all zeros: outlined on every side.
    const sides = new Float32Array(cellCount * 4);
    const diagonals = new Float32Array(cellCount * 4);
    let n = 0;
    for (const p of wall.pieces) {
      for (const nb of cellNeighbours(p.cells)) {
        sides.set(nb.slice(0, 4), n * 4);
        diagonals.set(nb.slice(4), n * 4);
        n++;
      }
    }
    blocks.geometry.setAttribute("aSides", new THREE.InstancedBufferAttribute(sides, 4));
    blocks.geometry.setAttribute("aDiagonals", new THREE.InstancedBufferAttribute(diagonals, 4));
    blocks.castShadow = true;
    blocks.receiveShadow = true;
    scene.add(blocks);

    const camera = new THREE.OrthographicCamera();
    camera.near = 1;
    camera.far = WALL_CAMERA_DISTANCE * 3;
    const baseDir = new THREE.Vector3(...WALL_CAMERA_DIR).normalize();
    const yawAxis = new THREE.Vector3(0, 1, 0);
    const pitchAxis = new THREE.Vector3(1, 0, 0);
    /** Points the camera: yaw > 0 moves it right, pitch > 0 moves it up (degrees). */
    const aim = (yaw: number, pitch: number) => {
      camera.position
        .copy(baseDir)
        .applyAxisAngle(pitchAxis, THREE.MathUtils.degToRad(-pitch))
        .applyAxisAngle(yawAxis, THREE.MathUtils.degToRad(yaw))
        .multiplyScalar(WALL_CAMERA_DISTANCE);
      camera.lookAt(0, 0, 0);
    };
    aim(0, 0);

    // Drawn depth per piece, in cells: starts settled, then glides after p.depth.
    const shown = wall.pieces.map((p) => -p.depth * WALL_STEP);
    // Click pop per piece, in cells towards the viewer: where it is, where it
    // is heading, and how long (ms) it stays out.
    const pop = new Float32Array(wall.pieces.length);
    const popTarget = new Float32Array(wall.pieces.length);
    const popHold = new Float32Array(wall.pieces.length);
    const matrix = new THREE.Matrix4();
    const place = () => {
      let i = 0;
      wall.pieces.forEach((p, n) => {
        const z = shown[n] + pop[n] - WALL_BLOCK_DEPTH / 2;
        for (const [x, y] of p.cells) {
          matrix.makeTranslation(x - WALL_COLS / 2 + 0.5, WALL_ROWS / 2 - y - 0.5, z);
          blocks.setMatrixAt(i++, matrix);
        }
      });
      const holeZ = -WALL_DEPTH_STEPS * WALL_STEP - WALL_BLOCK_DEPTH / 2;
      for (const [x, y] of wall.holes) {
        matrix.makeTranslation(x - WALL_COLS / 2 + 0.5, WALL_ROWS / 2 - y - 0.5, holeZ);
        blocks.setMatrixAt(i++, matrix);
      }
      blocks.instanceMatrix.needsUpdate = true;
    };

    // Colours, read from tokens by readTokens(): Clay (Paper) and each piece's Piece colour.
    const holeClay = new THREE.Color();
    const clay = wall.pieces.map(() => new THREE.Color());
    const pieceColor = wall.pieces.map(() => new THREE.Color());
    const readTokens = () => {
      const paper = token("--color-paper");
      holeClay.set(paper);
      wall.pieces.forEach((p, n) => {
        clay[n].set(paper);
        pieceColor[n].set(token(`--color-shape-${SHAPE_COLOR[p.k]}`));
      });
      // gl_FragColor is already sRGB-encoded where the outline is mixed in.
      edgeColor.value.set(token("--color-ink")).convertLinearToSRGB();
      (back.material as THREE.MeshBasicMaterial).color.set(paper);
      renderer.setClearColor(paper);
    };

    // Click glow per piece: 1 = full Piece colour, fading to 0.
    const glow = new Float32Array(wall.pieces.length);

    /** Clay, tinted by the Piece colour while a piece is on its way or glowing. */
    const color = new THREE.Color();
    const paint = () => {
      let i = 0;
      wall.pieces.forEach((p, n) => {
        const away = Math.abs(-p.target * WALL_STEP - shown[n]);
        const tint = Math.max(Math.min(1, away / WALL_COLOUR_SPAN), glow[n]);
        color.copy(clay[n]).lerp(pieceColor[n], tint);
        for (let c = 0; c < p.cells.length; c++) blocks.setColorAt(i++, color);
      });
      for (; i < cellCount; i++) blocks.setColorAt(i, holeClay);
      if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;
    };

    const fit = () => {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      renderer.setSize(w, h, false);
      const half = WALL_VIEW_CELLS / 2;
      const sx = w >= h ? (half * w) / h : half;
      const sy = w >= h ? half : (half * h) / w;
      Object.assign(camera, { left: -sx, right: sx, top: sy, bottom: -sy });
      camera.updateProjectionMatrix();
    };

    const draw = () => renderer.render(scene, camera);

    // Pointer follow, hover devices only: pointer position over the canvas as -1…1, and the eased follow.
    const hover = window.matchMedia("(hover: hover)").matches;
    const pointer = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    // Measured against the canvas, clamped, so it works full screen or in a band.
    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      pointer.y = THREE.MathUtils.clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    };

    let visible = false;
    let frame = 0;
    let last = 0;
    let clock = 0;
    let sinceTick = 0;
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1); // a long pause never jumps
      last = now;
      clock += dt * 1000;
      sinceTick += dt * 1000;
      const tick = interactive ? WALL_CALM_TICK_MS : motionMs("--motion-fall");
      if (sinceTick >= tick) {
        sinceTick %= tick;
        stepWall(wall);
      }
      const ease = 1 - Math.exp(-(interactive ? WALL_CALM_GLIDE_RATE : WALL_GLIDE_RATE) * dt);
      const fade = Math.exp(-WALL_GLOW_FADE_RATE * dt);
      const popOut = 1 - Math.exp(-WALL_POP_RATE * dt);
      const popIn = 1 - Math.exp(-WALL_POP_RETURN_RATE * dt);
      wall.pieces.forEach((p, n) => {
        shown[n] += (-p.depth * WALL_STEP - shown[n]) * ease;
        if (popHold[n] > 0) {
          popHold[n] -= dt * 1000;
          if (popHold[n] <= 0) popTarget[n] = 0;
        } else {
          glow[n] *= fade; // stays fully lit while held out
        }
        pop[n] += (popTarget[n] - pop[n]) * (popTarget[n] > pop[n] ? popOut : popIn);
      });
      const follow = 1 - Math.exp(-WALL_TILT_RATE * dt);
      tilt.x += (pointer.x - tilt.x) * follow;
      tilt.y += (pointer.y - tilt.y) * follow;
      const sway = WALL_SWAY_DEG * Math.sin((clock / WALL_SWAY_PERIOD_MS) * Math.PI * 2);
      // Screen y grows downwards: cursor up (tilt.y < 0) lifts the camera.
      aim(sway + tilt.x * WALL_TILT_DEG, -tilt.y * WALL_TILT_DEG);
      place();
      paint();
      draw();
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (reduced || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    const ro = new ResizeObserver(() => {
      fit();
      draw();
    });
    const mo = new MutationObserver(() => {
      readTokens();
      paint();
      draw();
    });

    // Click to light: which piece is under the pointer (hole cubes come after
    // the pieces' cells, 4 per piece, so they are skipped).
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const onClick = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const id = raycaster.intersectObject(blocks)[0]?.instanceId;
      if (id === undefined || id >= wall.pieces.length * 4) return;
      const n = Math.floor(id / 4);
      glow[n] = reduced && glow[n] > 0.5 ? 0 : 1;
      if (!reduced) {
        popTarget[n] = WALL_POP;
        popHold[n] = WALL_POP_HOLD_MS;
      } else {
        paint();
        draw();
      }
    };

    document.addEventListener("visibilitychange", run);
    if (interactive) canvas.addEventListener("click", onClick);
    if (hover && !reduced) window.addEventListener("pointermove", onPointer);
    io.observe(canvas);
    ro.observe(canvas);
    mo.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    readTokens();
    place();
    blocks.computeBoundingSphere(); // for the click raycast; pieces move < 2 cells
    paint();
    fit();
    draw();

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", run);
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("click", onClick);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      blocks.geometry.dispose();
      blocks.material.dispose();
      blocks.dispose();
      back.geometry.dispose();
      back.material.dispose();
      renderer.dispose();
    };
  }, [reduced, interactive]);

  return (
    <canvas
      ref={ref}
      className="block-wall"
      data-clickable={interactive || undefined}
      role="img"
      aria-label={label}
    />
  );
}

/**
 * Outlines each piece in Ink, not each cube. A fragment is near an edge when
 * it sits within WALL_EDGE_WIDTH of the box's side on two axes (box-local
 * space, so the line keeps its width at any depth). Per edge:
 * - along x or y: drawn unless the cube next to it on that side is in the piece;
 * - along z (a corner): drawn when both side neighbours are missing (outer
 *   corner) or both are there without the diagonal (inner crease).
 * fwidth keeps the line edge smooth.
 */
function outlinePieces(material: THREE.MeshLambertMaterial, edgeColor: { value: THREE.Color }) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.edgeHalf = { value: new THREE.Vector3(0.5, 0.5, WALL_BLOCK_DEPTH / 2) };
    shader.uniforms.edgeWidth = { value: WALL_EDGE_WIDTH };
    shader.uniforms.edgeColor = edgeColor;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        attribute vec4 aSides;
        attribute vec4 aDiagonals;
        varying vec3 vBoxPos;
        varying vec4 vSides;
        varying vec4 vDiagonals;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vBoxPos = position;
        vSides = aSides;
        vDiagonals = aDiagonals;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBoxPos;
        varying vec4 vSides;
        varying vec4 vDiagonals;
        uniform vec3 edgeHalf;
        uniform float edgeWidth;
        uniform vec3 edgeColor;`,
      )
      .replace(
        "#include <dithering_fragment>",
        `#include <dithering_fragment>
        vec3 gap = edgeHalf - abs(vBoxPos);
        vec3 aa = fwidth(gap);
        vec3 near = 1.0 - smoothstep(vec3(edgeWidth) - aa, vec3(edgeWidth) + aa, gap);
        bool right = vBoxPos.x > 0.0;
        bool up = vBoxPos.y > 0.0;
        float nx = right ? vSides.x : vSides.y;
        float ny = up ? vSides.z : vSides.w;
        float nd = up ? (right ? vDiagonals.x : vDiagonals.y) : (right ? vDiagonals.z : vDiagonals.w);
        float corner = (1.0 - abs(nx - ny)) * (1.0 - nx * nd);
        float edge = max(
          near.x * near.y * corner,
          max(near.x * near.z * (1.0 - nx), near.y * near.z * (1.0 - ny))
        );
        gl_FragColor.rgb = mix(gl_FragColor.rgb, edgeColor, edge);`,
      );
  };
  return material;
}
