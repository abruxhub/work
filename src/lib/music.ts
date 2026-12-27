/* Shared by the opening screen and the playlist player. */

/** Sent on window once the playlist is really playing. */
export const MUSIC_PLAYING = "music:playing";

/** Attribute for buttons whose click must not start the music. The value "close" also closes the player. */
export const QUIET = "data-quiet";
