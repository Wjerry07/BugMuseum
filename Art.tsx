import { useLayoutEffect, useRef } from "react";
export function Art({ id }: { id: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!;
    const k = "#211e25",
      w = "#fffdf4",
      r = "#ff493e",
      s = "#ba2532",
      y = "#ffcc33",
      a = "#ff9124";
    const b = (x: number, h: number, l: number, d: number, f = k) => {
      c.fillStyle = f;
      c.fillRect(x, h, l, d);
    };
    function oval(x: number, h: number, u: number, v: number, f = k) {
      for (let j = -v; j <= v; j++) {
        let i = Math.round(u * Math.sqrt(1 - (j / (v + 0.2)) ** 2));
        b(x - i, h + j, 2 * i + 1, 1, f);
      }
    }
    function star(x: number, h: number, f = k) {
      b(x - 2, h, 5, 1, f);
      b(x, h - 2, 1, 5, f);
      b(x, h, 1, 1, w);
    }
    function box(x: number, h: number, u: number, v: number, f: string) {
      b(x + 1, h, u - 2, v);
      b(x, h + 1, u, v - 2);
      b(x + 1, h + 1, u - 2, v - 2, f);
    }
    function dollar(x: number, h: number, f: string) {
      b(x + 3, h, 1, 11, f);
      for (let i = 1; i <= 9; i += 4) b(x + 1, h + i, 5, 1, f);
      b(x, h + 2, 2, 3, f);
      b(x + 5, h + 6, 2, 3, f);
    }
    c.clearRect(0, 0, 140, 64);
    if (id === -1) {
      for (let i of [-1, 1]) {
        b(8 + 4 * i, 1, 2, 2);
        b(8 + 3 * i, 3, 2, 2);
        for (let j = 0; j < 3; j++) b(8 + 7 * i, 6 + j * 3, 2, 2);
      }
      oval(9, 9, 7, 6);
      oval(9, 9, 5, 5, r);
      b(5, 4, 9, 3);
      b(8, 6, 2, 9);
      b(5, 9, 2, 2);
      b(11, 9, 2, 2);
      return;
    }
    if (id === 0) {
      oval(69, 56, 48, 2, "#211e2524");
      oval(91, 39, 18, 16);
      oval(91, 39, 16, 14, s);
      oval(92, 37, 14, 12, r);
      oval(101, 35, 3, 3);
      oval(98, 45, 3, 3);
      for (let i = 0; i < 2; i++) {
        let x = 54 + i * 26;
        oval(x, 9, 3, 3);
        b(x - 1, 11, 3, 4);
        b(x + (i ? -4 : 1), 14, 5, 5);
      }
      oval(69, 33, 24, 21);
      oval(69, 33, 22, 19, s);
      oval(67, 31, 20, 17, r);
      b(55, 19, 4, 2, "#ff9380");
      b(59, 17, 6, 2, "#ff9380");
      for (let x of [54, 72]) {
        b(x, 25, 4, 7);
        b(x, 25, 1, 2, w);
        b(x - 2, 33, 6, 2, "#ff9984");
      }
      b(61, 32, 2, 2);
      b(67, 32, 2, 2);
      b(63, 34, 4, 1);
      oval(84, 49, 9, 6);
      oval(84, 49, 7, 4, r);
      b(80, 49, 2, 4);
      b(84, 49, 2, 4);
      for (let j = 0; j < 21; j++) {
        let x = 31 + Math.floor(j / 3);
        b(x, 32 + j, 37, 1);
        if (j > 1) b(x + 2, 32 + j, 33, 1, j === 2 ? "#b3b3c1" : "#565665");
      }
      box(38, 52, 51, 5, "#9998aa");
      b(40, 53, 31, 1, "#d0cfd9");
      b(49, 40, 6, 6, w);
      b(48, 41, 8, 4, w);
      b(50, 42, 1, 2);
      b(53, 42, 1, 2);
      b(51, 45, 2, 1);
      box(21, 46, 7, 7, w);
      b(23, 48, 4, 3, "#aaa");
      box(25, 44, 10, 12, w);
      b(31, 45, 3, 10, "#ccc6bc");
      b(27, 43, 6, 2);
      b(29, 38, 1, 3, "#999");
      b(27, 36, 2, 2, "#999");
      for (let i = 0; i < 3; i++) {
        b(21 - i * 2, 17 + i * 2, 2, 2, r);
        b(21 - i * 2, 25 - i * 2, 2, 2, r);
        b(32 + i * 2, 17 + i * 2, 2, 2, r);
        b(32 + i * 2, 25 - i * 2, 2, 2, r);
      }
      for (let i = 0; i < 5; i++) b(28 - i, 16 + i * 2, 2, 2, r);
      star(43, 10);
      star(115, 38);
      star(13, 35, y);
      star(94, 18, y);
      b(108, 10, 3, 8);
      b(108, 20, 3, 3);
      b(114, 13, 2, 5);
      b(116, 10, 2, 4);
      return;
    }
    oval(32, 35, 17, 1, "#25183824");
    if (id > 7) {
      const tint = ["#ff697b", "#ac85ff", "#55c2ed", "#f6a442", "#56d3a6"][
        id % 5
      ];
      const glyphs = [
        "+",
        "−",
        "±",
        "%",
        "#",
        "×",
        "?",
        "∑",
        "÷",
        "=",
        "!",
        "0",
        "1",
        "B",
        "±",
        ":",
        "[]",
        "()",
        "{}",
        "<>",
        "JS",
        "..",
        "=>",
        "Σ",
        "Ø",
        "↻",
        "∀",
        "&",
        "K",
        "S",
        "?",
        "{}",
        "n",
        "∅",
      ];
      const symbol =
        id >= 122
          ? "<>"
          : id >= 115
            ? "DB"
            : id >= 108
              ? "px"
              : (glyphs[id - 8] ??
                (id <= 57
                  ? "Aa"
                  : id <= 69
                    ? "31"
                    : id <= 81
                      ? "@"
                      : id <= 91
                        ? "↻"
                        : id <= 100
                          ? "↖"
                          : "!"));
      const screen = id % 3;
      if (screen === 0) {
        box(16, 8, 32, 26, tint);
        box(18, 10, 28, 19, w);
        b(28, 34, 8, 3);
        b(24, 37, 16, 1);
      } else if (screen === 1) {
        box(18, 7, 28, 30, tint);
        box(20, 12, 24, 21, w);
        b(22, 9, 3, 2);
        b(27, 9, 3, 2);
      } else {
        oval(32, 22, 15, 15);
        oval(32, 22, 14, 14, tint);
        oval(32, 22, 11, 11);
        oval(32, 22, 10, 10, w);
      }
      c.fillStyle = k;
      c.font = "bold 13px monospace";
      c.textAlign = "center";
      c.fillText(symbol, 32, screen ? 26 : 24);
      star(12, 13);
      star(52, 10);
      star(51, 30, tint);
      return;
    }
    if (id === 1) {
      for (let i = 0; i < 3; i++) {
        let h = 30 - i * 4;
        box(15, h, 18, 6, a);
        b(17, h + 1, 14, 2, y);
        for (let x = 18; x < 32; x += 4) b(x, h + 2, 1, 3, "#cb661e");
      }
      oval(39, 22, 12, 13);
      oval(39, 22, 11, 12, a);
      oval(37, 21, 10, 11, y);
      oval(37, 21, 8, 9, "#e0851e");
      oval(37, 22, 7, 8, y);
      dollar(34, 16, "#99451e");
      b(32, 12, 5, 1, w);
      b(29, 14, 3, 2, w);
    } else if (id === 2) {
      for (let i = 0; i < 2; i++) {
        let x = 17 + i * 11,
          h = 8 + i * 4;
        box(x, h, 19, 24, i ? w : "#62aedf");
        b(x + 1, h + 1, 17, 4, i ? "#67c0ff" : "#3989d9");
        for (let j = 0; j < 4; j++) {
          b(x + 2 + j * 4, h + 22, 2, 3);
          b(x + 2 + j * 4, h + 22, 2, 2, w);
        }
        b(x + 4, h + 8, 11, 1);
        b(x + 4, h + 11, 8, 1);
        b(x + 4, h + 15, 11, 2, "#5697da");
      }
      oval(46, 30, 6, 6);
      oval(46, 30, 5, 5, "#4dde97");
      for (let i = 0; i < 5; i++) b(43 + i, 30 + (i < 2 ? i : 3 - i), 2, 2);
    } else if (id === 3) {
      box(21, 9, 6, 6, "#8857d6");
      box(37, 9, 6, 6, "#8857d6");
      box(29, 6, 6, 5, "#bd90ff");
      oval(32, 23, 14, 13);
      oval(32, 23, 13, 12, "#935ee2");
      oval(32, 22, 12, 11, "#c19bff");
      oval(32, 22, 10, 10);
      oval(32, 22, 9, 9, w);
      b(31, 15, 2, 8);
      for (let j = 0; j < 5; j++) b(32 + j, 22 + j, 2, 2, r);
      b(31, 13, 2, 2);
      b(23, 21, 2, 2);
      b(40, 21, 2, 2);
      b(31, 30, 2, 2);
    } else if (id === 4) {
      box(17, 10, 30, 22, "#4cd9ac");
      b(22, 31, 6, 5);
      b(23, 30, 4, 4, "#4cd9ac");
      b(24, 15, 2, 12);
      b(31, 15, 2, 12);
      b(25, 20, 7, 2);
      b(37, 20, 2, 7);
      b(37, 15, 2, 2);
    } else if (id === 5) {
      for (let j = 0; j < 10; j++) {
        let t = j * 0.628;
        box(
          30 + Math.round(Math.sin(t) * 11),
          20 + Math.round(Math.cos(t) * 11),
          5,
          5,
          "hsl(355 90% " + (42 + j * 5) + "%)",
        );
      }
    } else if (id === 6) {
      for (let i = 0; i < 12; i++) box(33 + i, 23 + i, 6, 5, a);
      oval(29, 19, 11, 11);
      oval(29, 19, 10, 10, "#55b6e9");
      oval(29, 19, 8, 8);
      oval(29, 19, 7, 7, "#dafaff");
      b(24, 16, 2, 4, w);
      b(26, 14, 3, 2, w);
    } else {
      box(14, 12, 36, 22, w);
      b(15, 13, 34, 5, r);
      oval(23, 23, 3, 3);
      b(18, 27, 10, 4);
      for (let i = 0; i < 3; i++) b(32, 21 + 4 * i, 14 - i * 2, 2);
    }
    star(13, 15);
    star(52, 11);
    b(54, 26, 2, 2);
    b(21, 6, 1, 1);
  }, [id]);
  return (
    <canvas
      aria-hidden
      ref={ref}
      width={id < 0 ? 18 : id ? 64 : 132}
      height={id < 0 ? 17 : id ? 44 : 64}
    />
  );
}
