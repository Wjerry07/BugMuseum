const mdn = "https://developer.mozilla.org/en-US/docs/Web/";
const js = mdn + "JavaScript/Reference/Global_Objects/";
const refs: Record<number, [string, string]> = {
  4: [
    "Paseo · 输入法选词误发送 #312",
    "https://github.com/getpaseo/paseo/issues/312",
  ],
  24: ["MDN · Array", js + "Array"],
  25: ["MDN · map 与 parseInt", js + "Array/map"],
  50: ["MDN · RegExp.test", js + "RegExp/test"],
  58: [
    "Microsoft · Excel 的 1900 年兼容问题",
    "https://learn.microsoft.com/en-us/office/troubleshoot/excel/wrongly-assumes-1900-is-leap-year",
  ],
  59: ["MDN · 月份索引", js + "Date/getMonth"],
  75: ["MDN · fetch", mdn + "API/Window/fetch"],
  82: ["MDN · 闭包", mdn + "JavaScript/Guide/Closures"],
  85: ["MDN · Promise.allSettled", js + "Promise/allSettled"],
  92: [
    "React · 状态快照与更新队列",
    "https://react.dev/learn/adding-interactivity",
  ],
  101: [
    "NASA JPL · Mars Climate Orbiter",
    "https://www.jpl.nasa.gov/missions/mars-climate-orbiter/",
  ],
};
for (const n of [39, 40, 41])
  refs[n] = ["MDN · JSON.stringify", js + "JSON/stringify"];
for (const n of [42, 43, 44])
  refs[n] = ["MDN · Intl.Segmenter", js + "Intl/Segmenter"];
for (const n of [70, 71, 72])
  refs[n] = ["MDN · URLSearchParams", mdn + "API/URLSearchParams"];
export default refs;

refs[108] = ["MDN · box-sizing", mdn + "CSS/Reference/Properties/box-sizing"];
refs[109] = ["MDN · min-width", mdn + "CSS/Reference/Properties/min-width"];
refs[116] = [
  "PostgreSQL · NOT IN",
  "https://www.postgresql.org/docs/18/functions-subquery.html",
];
refs[122] = [
  "Python · 可变默认值",
  "https://docs.python.org/3/faq/programming.html",
];
refs[126] = [
  "Java · 引用相等",
  "https://docs.oracle.com/javase/specs/jls/se26/jls26.pdf#page=717",
];
