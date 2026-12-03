/** Block wall (/example_3d): the seven Falling blocks pieces tiled into a 3D wall. */

/** Wall size in cells. Larger than any view (a 21:9 band at full Sway and pointer follow included), so its edges never show. */
export const WALL_COLS = 64;
export const WALL_ROWS = 36;

/** How far a piece can sit back from the front, in Steps. */
export const WALL_DEPTH_STEPS = 6;
/** One Step of depth, in cells. A piece's target moves one Step per tick; the drawn piece glides after it. */
export const WALL_STEP = 0.25;
/** Each cube's depth in cells: deep enough that a pushed-out piece never shows its back. */
export const WALL_BLOCK_DEPTH = 4;
/** Share of pieces handed a new depth each tick. */
export const WALL_MOVE_SHARE = 0.03;

/** Camera: orthographic, looking down-left onto the wall, so piece sides show. */
export const WALL_CAMERA_DIR: [x: number, y: number, z: number] = [0.32, 0.26, 1];
/** Cells visible across the shorter side of the view. */
export const WALL_VIEW_CELLS = 15;

/** Lights: a fill plus one key light from the front left. Tuned so a lit front face renders exactly as its token (a Clay piece = the page's Paper), the top a shade darker, the side darker still. */
export const WALL_AMBIENT = 1.167;
export const WALL_KEY = 2.334;
export const WALL_KEY_DIR: [x: number, y: number, z: number] = [-0.4, 0.5, 1];

/** Ink outline width, in cells. */
export const WALL_EDGE_WIDTH = 0.035;

/** Shadows from the key light: map size in px, and the area it covers in cells. */
export const WALL_SHADOW_MAP = 4096;
export const WALL_SHADOW_SPAN = 36;

/** Glide: how fast a drawn piece closes on its depth, per second (higher = snappier). */
export const WALL_GLIDE_RATE = 5;

/** Colour while gliding: a piece is in full Piece colour this far (cells) from where it is heading, Clay once there. */
export const WALL_COLOUR_SPAN = 0.5;

/** Sway: the camera swings ± this many degrees around the wall, one full swing per period. */
export const WALL_SWAY_DEG = 15;
export const WALL_SWAY_PERIOD_MS = 18000;
/** Pointer follow (hover devices only): the camera moves the way the cursor does, up to this many degrees; and how fast it follows, per second. */
export const WALL_TILT_DEG = 10;
export const WALL_TILT_RATE = 4;
/** Camera distance from the wall's centre, in cells (orthographic: framing only). */
export const WALL_CAMERA_DISTANCE = 100;

/** Front-page section: start loading three.js once the section is this close to the viewport. */
export const BLOCK_WALL_PRELOAD = { threshold: 0, rootMargin: "600px 0px" } as const;

/**
 * Interactive mode (opt-in, the /example_3d playground). The wall runs calmer,
 * so a click stands out: a depth step every WALL_CALM_TICK_MS (not
 * --motion-fall) and a slower glide.
 */
export const WALL_CALM_TICK_MS = 550;
export const WALL_CALM_GLIDE_RATE = 2.2;

/** A clicked piece pops out towards the viewer by this many cells, like a piano key: fast but visible. */
export const WALL_POP = 1;
/** Out: per second (≈ 150ms to get there). Held for WALL_POP_HOLD_MS, then back in slowly. */
export const WALL_POP_RATE = 20;
export const WALL_POP_HOLD_MS = 700;
export const WALL_POP_RETURN_RATE = 1.5;
/** A clicked piece shows its Piece colour while held, then fades back to Clay at this rate, per second. */
export const WALL_GLOW_FADE_RATE = 1;
