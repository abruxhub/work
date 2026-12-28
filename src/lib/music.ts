/* Links the record in the opening screen to Spotify's player in the corner. */
export type MusicState = "off" | "starting" | "paused" | "playing" | "stuck" | "failed"; // off: loading or closed. stuck: asked to play, but nothing played. failed: only Spotify's own button works

let state: MusicState = "off";
const listeners = new Set<() => void>();

export const music = {
  get: () => state,
  set(next: MusicState) {
    state = next;
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => { listeners.delete(l); };
  },
};

/** Sent on window to play, pause, or open the player again after it was closed. */
export const MUSIC_TOGGLE = "music:toggle";

/** Attribute for buttons whose click must not start the music. */
export const QUIET = "data-quiet";
