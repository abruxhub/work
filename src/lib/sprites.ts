/* Pixel drawings shared by the sunset (one colour, "#") and the stickers (one letter per colour, see gear.tsx). */
export const GUANACO = ["...........#.#.", "...........###.", "...........####", "...........##..", "...........##..", "...........##..", "..########.##..", ".############..", ".############..", ".###########...", ".##.......##...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#..."];
export const GRAZING = ["..########......", ".###########....", ".############...", ".###########.#..", ".##.......##.#..", ".#.#.....#.#..#.", ".#.#.....#.#.###", ".#.#.....#.#.##.", ".#.#.....#.#...."];
export const YOUNG = [".......#.#", ".......###", ".......##.", ".#####.#..", "########..", ".######...", ".#...#....", ".#...#....", ".#...#...."];
export const CONDOR = [["##.........##", ".####...####.", "...#######...", "......#......"], ["...#.....#...", "..###...###..", ".###########.", "......#......"]];
export const FLAMINGO = [["...##.", "...#.#", "...#..", ".###..", "####..", ".##...", "..#...", "..#...", "..#..."], ["......", "......", ".####.", "####.#", ".##..#", "..#..#", "..#.##", "..#...", "..#..."]];

/* A little abril, one letter per colour: hair, light strand, skin, glasses, eyes, mouth, jersey, trim, white, trousers. */
export const ABRIL_COLORS = { H: "#4a2a1f", L: "#d9a95a", S: "#f0bf9f", G: "#5b2530", E: "#141011", M: "#a01827", J: "#2a2b26", T: "#e0a02f", W: "#fdf8ee", P: "#141011" } as const;
export const ABRIL = {
  front: ["....HHHHHH....", "...HHHLLHHH...", "..HHHLLHHHHH..", "..HHLSSSSHHH..", "..HHSSSSSSHH..", "..HSGGSSGGSH..", "..HGWEGGWEGH..", "..HSGGSSGGSH..", "..HHSSSSSSHH..", "..HHSSMMSSHH..", "..HHHSSSSHHH..", "..HHJTSSTJHH..", ".HHJJJTTJJJHH.", ".HHJWJWWJWJHH.", ".HTJJJWWJJJTH.", ".HSJJJJJJJJSH.", "..SJJJJJJJJS..", "..SJJJJJJJJS..", "...TTTTTTTT...", "...PPPPPPPP...", "...PPP..PPP...", "...PPP..PPP...", "...PPP..PPP...", "...WWW..WWW..."],
  wave: ["....HHHHHH....", "...HHHLLHHH...", "..HHHLLHHHHH..", "..HHLSSSSHHH..", "..HHSSSSSSHH..", "..HSGGSSGGSH..", "..HGWEGGWEGH..", "..HSGGSSGGSHSS", "..HHSSSSSSHHSS", "..HHSSMMSSHHS.", "..HHHSSSSHHHS.", "..HHJTSSTJHTT.", ".HHJJJTTJJJJJ.", ".HHJWJWWJWJJ..", ".HTJJJWWJJJH..", ".HSJJJJJJJJH..", "..SJJJJJJJJ...", "..SJJJJJJJJ...", "...TTTTTTTT...", "...PPPPPPPP...", "...PPP..PPP...", "...PPP..PPP...", "...PPP..PPP...", "...WWW..WWW..."],
  step: ["...HHHHHHH....", "..HHHHLLLHH...", ".HHHHHHLSSSH..", ".HHHHHSSSSSS..", ".HHHHSSGGSGG..", ".HHHHGGWEGWE..", ".HHHHSSGGSGG..", ".HHHHSSSSSSS..", ".HHHHSSSSMM...", ".HHHHHSSSS....", "HHHHJTSSS.....", "HHHJJJTTJ.....", "HHHJJJJJJJ....", "HHHJJTTJWJ....", ".HHJJSSJJJ....", "..HJJJSSJJ....", "...JJJJSJJ....", "...TTTTTTT....", "...PPPPPPP....", "...PPPPPPP....", "...PPP.PPP....", "..PPP...PPP...", "..PPP...PPP...", "..WWW...WWW..."], // facing right
  stand: ["...HHHHHHH....", "..HHHHLLLHH...", ".HHHHHHLSSSH..", ".HHHHHSSSSSS..", ".HHHHSSGGSGG..", ".HHHHGGWEGWE..", ".HHHHSSGGSGG..", ".HHHHSSSSSSS..", ".HHHHSSSSMM...", ".HHHHHSSSS....", "HHHHJTSSS.....", "HHHJJJTTJ.....", "HHHJJJJJJJ....", "HHHJJTTJWJ....", ".HHJJSSJJJ....", "..HJJJSSJJ....", "...JJJJSJJ....", "...TTTTTTT....", "...PPPPPPP....", "....PPPPP.....", "....PPPP......", "....PPPP......", "....PPPP......", "....WWWW......"],
};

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
