/* Pixel drawings shared by the sunset (one colour, "#") and the stickers (one letter per colour, see gear.tsx). */
export const GUANACO = ["...........#.#.", "...........###.", "...........####", "...........##..", "...........##..", "...........##..", "..########.##..", ".############..", ".############..", ".###########...", ".##.......##...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#..."];
export const GRAZING = ["..########......", ".###########....", ".############...", ".###########.#..", ".##.......##.#..", ".#.#.....#.#..#.", ".#.#.....#.#.###", ".#.#.....#.#.##.", ".#.#.....#.#...."];
export const YOUNG = [".......#.#", ".......###", ".......##.", ".#####.#..", "########..", ".######...", ".#...#....", ".#...#....", ".#...#...."];
export const CONDOR = [["##.........##", ".####...####.", "...#######...", "......#......"], ["...#.....#...", "..###...###..", ".###########.", "......#......"]];
export const FLAMINGO = [["...##.", "...#.#", "...#..", ".###..", "####..", ".##...", "..#...", "..#...", "..#..."], ["......", "......", ".####.", "####.#", ".##..#", "..#..#", "..#.##", "..#...", "..#..."]];

/* A little abril, one letter per colour: hair, blonde front strands, skin, eyes, mouth, jersey, trim, white, trousers. */
export const ABRIL_COLORS = { H: "#4a2a1f", L: "#f5d983", S: "#f0bf9f", E: "#141011", M: "#a01827", J: "#1d6146", T: "#e0a02f", W: "#fdf8ee", P: "#141011" } as const;
export const ABRIL = {
  front: ["....HHHHHH....", "...HHHHHHHH...", "..HHHLHHLHHH..", "..HHLLSSLLHH..", "..HLLSSSSLLH..", "..HLSSSSSSLH..", "..HLSESSESLH..", "..HLSESSESLH..", "..HLSSSSSSLH..", "..HLSSMMSSLH..", "..HLLSSSSLLH..", "..HLJTSSTJLH..", ".HHLJJTTJJLHH.", ".HHLWJWWJWLHH.", ".HTJJJWWJJJTH.", ".HSJJJJJJJJSH.", "..SJJJJJJJJS..", "..SJJJJJJJJS..", "...TTTTTTTT...", "...PPPPPPPP...", "...PPP..PPP...", "...PPP..PPP...", "...PPP..PPP...", "...WWW..WWW..."],
  wave: ["....HHHHHH....", "...HHHHHHHH...", "..HHHLHHLHHH..", "..HHLLSSLLHH..", "..HLLSSSSLLH..", "..HLSSSSSSLH..", "..HLSESSESLH..", "..HLSESSESLHSS", "..HLSSSSSSLHSS", "..HLSSMMSSLHS.", "..HLLSSSSLLHS.", "..HLJTSSTJLTT.", ".HHLJJTTJJLJJ.", ".HHLWJWWJWLJ..", ".HTJJJWWJJJH..", ".HSJJJJJJJJH..", "..SJJJJJJJJ...", "..SJJJJJJJJ...", "...TTTTTTTT...", "...PPPPPPPP...", "...PPP..PPP...", "...PPP..PPP...", "...PPP..PPP...", "...WWW..WWW..."],
  step: ["...HHHHHHH....", "..HHHHHHHHH...", ".HHHHHHHLLLH..", ".HHHHHLLSSSS..", ".HHHHLLSSSSS..", ".HHHHLSSESSE..", ".HHHHLSSESSE..", ".HHHHLSSSSSS..", ".HHHHLSSSSMM..", ".HHHHLSSSSSS..", "HHHHHLTSSS....", "HHHHJLLTJ.....", "HHHJJJLJJJ....", "HHHJJTTJWJ....", ".HHJJSSJJJ....", "..HJJJSSJJ....", "...JJJJSJJ....", "...TTTTTTT....", "...PPPPPPP....", "...PPPPPPP....", "...PPP.PPP....", "..PPP...PPP...", "..PPP...PPP...", "..WWW...WWW..."], // facing right
  stand: ["...HHHHHHH....", "..HHHHHHHHH...", ".HHHHHHHLLLH..", ".HHHHHLLSSSS..", ".HHHHLLSSSSS..", ".HHHHLSSESSE..", ".HHHHLSSESSE..", ".HHHHLSSSSSS..", ".HHHHLSSSSMM..", ".HHHHLSSSSSS..", "HHHHHLTSSS....", "HHHHJLLTJ.....", "HHHJJJLJJJ....", "HHHJJTTJWJ....", ".HHJJSSJJJ....", "..HJJJSSJJ....", "...JJJJSJJ....", "...TTTTTTT....", "...PPPPPPP....", "....PPPPP.....", "....PPPP......", "....PPPP......", "....PPPP......", "....WWWW......"],
  kick: ["....HHHHHH....", "...HHHHHHHH...", "..HHHLHHLHHH..", "..HHLLSSLLHH..", "..HLLSSSSLLH..", "..HLSSSSSSLH..", "..HLSESSESLH..", "..HLSESSESLHSS", "..HLSSSSSSLHSS", "..HLSSMMSSLHS.", "..HLLSSSSLLHS.", "..HLJTSSTJLTT.", ".HHLJJTTJJLJJ.", ".HHLWJWWJWLJ..", ".HTJJJWWJJJH..", ".HSJJJJJJJJH..", "..SJJJJJJJJ...", "..SJJJJJJJJ...", "...TTTTTTTT...", "...PPPPPPPP...", "..PPP..PPP....", ".PPP...PPP....", "WPP....PPP....", "WW.....WWW...."], // dancing
  up: ["....HHHHHH....", "...HHHHHHHH...", "..HHHLHHLHHH..", "..HHLLSSLLHH..", "..HLLSSSSLLH..", "..HLSSSSSSLH..", "..HLSESSESLH..", "SSHLSESSESLHSS", "SSHLSSSSSSLHSS", ".SHLSSMMSSLHS.", ".SHLLSSSSLLHS.", ".TTLJTSSTJLTT.", ".JJLJJTTJJLJJ.", "..JLWJWWJWLJ..", "..HJJJWWJJJH..", "..HJJJJJJJJH..", "...JJJJJJJJ...", "...JJJJJJJJ...", "...TTTTTTTT...", "...PPPPPPPP...", "...PPP..PPP...", "...PPP..PPP...", "...PPP..PPP...", "...WWW..WWW..."],
  dip: ["..............", "..............", "....HHHHHH....", "...HHHHHHHH...", "..HHHLHHLHHH..", "..HHLLSSLLHH..", "..HLLSSSSLLH..", "..HLSSSSSSLH..", "..HLSESSESLH..", "..HLSESSESLH..", "..HLSSSSSSLH..", "..HLSSMMSSLH..", "..HLLSSSSLLH..", "..HLJTSSTJLH..", ".HHLJJTTJJLHH.", ".HHLWJWWJWLHH.", ".HTJJJWWJJJTH.", ".HSJJJJJJJJSH.", "..SJJJJJJJJS..", "..SJJJJJJJJS..", "...TTTTTTTT...", "..PPPPPPPPPP..", "..PPP....PPP..", "..WWW....WWW.."],
};

export const NOTES = [["..##", "..#.", "..#.", "###.", "##.."], ["..######", "..#....#", "..#....#", "###..###", "##...##."]];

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
  folder: [
    "................", "................", ".DDDDDD.........", "DBBBBBBD........", "DBBBBBBBDDDDDDD.", "DBBBBBBBBBBBBBBD", "DGGGGGGGGGGGGGGD", "DBBBBBBBBBBBBBBD",
    "DBBBBBBBBBBBBBBD", "DBBBBBBBBBBBBBBD", "DBBBBBBBBBBBBBBD", "DBBBBBBBBBBBBBBD", "DCCCCCCCCCCCCCCD", ".DDDDDDDDDDDDDD.", "................", "................",
  ],
  camera: [
    "................", "................", ".....DDDDDD.....", "....DEEEEEED....", ".DDDDDDDDDDDDDD.", "DBBBBBBBBBBBBYBD", "DEEEEDDDDDDEEEED", "DEEEDWWWWWWDEEED",
    "DEEDWSSSSSSWDEED", "DEEDWSSWSSSWDEED", "DEEDWSSSSSSWDEED", "DEEEDWWWWWWDEEED", "DBBBBDDDDDDBBBBD", ".DDDDDDDDDDDDDD.", "................", "................",
  ],
  question: [
    "...DDDDDDDDD....", "...DWWWWWWDDD...", "...DWWWWWWDWDD..", "...DWWWWWWDDDD..", "...DWWBBBBWWWD..", "...DWBBWWBBWWD..", "...DWWWWWBBWWD..", "...DWWWWBBWWWD..",
    "...DWWWBBWWWWD..", "...DWWWBBWWWWD..", "...DWWWWWWWWWD..", "...DWWWBBWWWWD..", "...DWWWBBWWWWD..", "...DWWWWWWWWWD..", "...DDDDDDDDDDD..", "................",
  ],
  star: [
    "................", ".......DD.......", "......DBBD......", "......DBBD......", ".....DBGBBD.....", "DDDDDDBGBBDDDDDD", "DBBBBBGGBBBBBBBD", ".DBGGGGBBBBBBBD.",
    "..DBBBBBBBBBBD..", "...DBBBBBBBBD...", "...DBBBBBBBBD...", "..DBBBBCCBBBBD..", "..DBBCCDDCCBBD..", ".DBCCDD..DDCCBD.", ".DDDD......DDDD.", "................",
  ],
} as const;
