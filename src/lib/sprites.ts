/* Pixel drawings shared by the sunset (one colour, "#") and the stickers (one letter per colour, see gear.tsx). */
export const GUANACO = ["...........#.#.", "...........###.", "...........####", "...........##..", "...........##..", "...........##..", "..########.##..", ".############..", ".############..", ".###########...", ".##.......##...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#..."];
export const GRAZING = ["..########......", ".###########....", ".############...", ".###########.#..", ".##.......##.#..", ".#.#.....#.#..#.", ".#.#.....#.#.###", ".#.#.....#.#.##.", ".#.#.....#.#...."];
export const YOUNG = [".......#.#", ".......###", ".......##.", ".#####.#..", "########..", ".######...", ".#...#....", ".#...#....", ".#...#...."];
export const CONDOR = [["##.........##", ".####...####.", "...#######...", "......#......"], ["...#.....#...", "..###...###..", ".###########.", "......#......"]];
export const FLAMINGO = [["...##.", "...#.#", "...#..", ".###..", "####..", ".##...", "..#...", "..#...", "..#..."], ["......", "......", ".####.", "####.#", ".##..#", "..#..#", "..#.##", "..#...", "..#..."]];

export const STICKERS = {
  guanaco: [
    "................", "............D.D.", "............DDD.", "............BeBB", "............BBBD", "............BC..", "............BC..", "...BBBBBBB..BC..",
    "..BBBBBBBBBBBC..", ".BBBBBBBBBBBCC..", ".BBBBBBBBBBCC...", ".B.CCCCCCCCC....", "...BB.....BB....", "...B.B....B.B...", "...B.B....B.B...", "...D.D....D.D...",
  ],
  flag: [
    "G...............", "GSSS.....SSSSS..", "GSSSSSSSSSSSSSS.", "GSSSSSSSSSSSSSS.", "GSSSSSSSSSSSSSS.", "GWWWSSSSSWWWWWW.", "GWWWWWYYWWWWWWW.", "GWWWWYYYYWWWWWW.",
    "GWWWWWYYWWWWWWW.", "GSSSWWWWWSSSSSS.", "GSSSSSSSSSSSSSS.", "GSSSSSSSSSSSSSS.", "GSSSSSSSSS...SS.", "G...SSSSS.......", "G...............", "G...............",
  ],
  mouse: [
    "........D.......", ".......D........", "........D.......", ".....DDDDDD.....", "....DEEGGEED....", "...DEEEWWEEED...", "...DEEEWWEEED...", "...DEEEGGEEED...",
    "...DGGGGGGGGD...", "...DEEEEEEEED...", "...DEGEEEEGED...", "...DEEGEEGEED...", "...DEEEGGEEED...", "...DEEGEEGEED...", "....DEEEEEED....", ".....DDDDDD.....",
  ],
  gamepad: [
    "................", "................", "...DDD....DDD...", "..DBBBDDDDBBBD..", ".DBBBBBBBBBBBBD.", ".DBBWBBBBBBYBBD.", "DBBWWWBBBBYBYBBD", "DBBBWBBCCBBYBBBD",
    "DBBBBBBBBBBBBBBD", "DBBBBDDDDDDBBBBD", "DBBBD......DBBBD", "DBBD........DBBD", ".DD..........DD.", "................", "................", "................",
  ],
  letter: [
    "................", "................", "................", "DDDDDDDDDDDDDDDD", "DWWWWWWWWWWWWWWD", "DBWWWWWWWWWWWWBD", "DWBWWWWWWWWWWBWD", "DWWBWWWWWWWWBWWD",
    "DWWWBWWWWWWBWWWD", "DWWWWBWYYWBWWWWD", "DWWWWWYYYYWWWWWD", "DWWWWWWYYWWWWWWD", "DWWWWWWWWWWWWWWD", "DDDDDDDDDDDDDDDD", "................", "................",
  ],
} as const;
