import { native } from "./native";
import { useState } from "react";
import { experiments, type Experiment } from "./experiments";
import raw from "./experiments.ts?raw";
import { simulation } from "./catalog";

const snippets = raw
  .split(/^    bug: /m)
  .slice(1)
  .map((block) =>
    block
      .split(/^  \},/m)[0]
      .trim()
      .replace(/,$/, "")
      .split(/,\r?\n    fix: /),
  );

async function evaluate(fn: Experiment["bug"], x: string) {
  try {
    return String(await fn(x));
  } catch (e) {
    return e instanceof Error ? e.name + " · " + e.message : String(e);
  }
}
const visible = (s: string) => (s.trim() ? s : JSON.stringify(s));
export function Playground({ i, tab }: { i: number; tab: number }) {
  const e = experiments[i - 7];
  const [value, change] = useState(e.cases[0][0]);
  const [outputs, update] = useState<string[]>([]);
  const [results, set] = useState<string[][]>([]);
  const [round, inc] = useState(0);
  const run = (x: string) =>
    Promise.all([evaluate(e.bug, x), evaluate(e.fix, x)]);
  if (tab === 2)
    return (
      <>
        {native[i + 1] && (
          <p>以下是原语言示例，试玩与断言使用本地 TypeScript 模型。</p>
        )}
        {(native[i + 1] ?? snippets[i - 7]).map((s, j) => (
          <div key={j}>
            <b>{j ? "修复版本" : "Bug 版本"}</b>
            <pre>{s.trim().replace(/\n    /g, "\n")}</pre>
          </div>
        ))}
      </>
    );
  if (tab === 4)
    return (
      <>
        <p>同一组输入分别运行两个版本。首个用例用来触发 Bug。</p>
        <button
          className="cta"
          onClick={async () => {
            set(await Promise.all(e.cases.map(([x]) => run(x))));
            inc(round + 1);
          }}
        >
          运行测试
        </button>
        {round > 0 && (
          <p>
            第 {round} 轮 · 修复通过{" "}
            {results.filter((r, j) => r[1] === e.cases[j][1]).length} /{" "}
            {results.length}
          </p>
        )}
        {results.map((r, j) => (
          <div className="case" key={j}>
            输入 {JSON.stringify(e.cases[j][0])} → 预期 {visible(e.cases[j][1])}
            {r.map((s, n) => (
              <div key={n} className={s === e.cases[j][1] ? "pass" : "fail"}>
                {n ? "修复版本" : "Bug 版本"} ·{" "}
                {s === e.cases[j][1] ? "通过" : "失败"}　{visible(s)}
              </div>
            ))}
          </div>
        ))}
      </>
    );
  function edit(v: string) {
    change(v);
    update([]);
  }
  return (
    <>
      <div className="row">
        <strong>{e.description}</strong>
        <button className="reset" onClick={() => edit(e.cases[0][0])}>
          重置
        </button>
      </div>
      <div className="demo">
        <div className="row">
          {e.cases.map(([x], j) => (
            <button key={j} aria-pressed={x === value} onClick={() => edit(x)}>
              {j ? "样例二" : "触发样例"} · {visible(x)}
            </button>
          ))}
        </div>
        <form
          className="row"
          onSubmit={async (ev) => {
            ev.preventDefault();
            update(await run(value));
          }}
        >
          <input
            aria-label="实验输入"
            maxLength={256}
            value={value}
            onChange={(ev) => edit(ev.target.value)}
          />
          <button className="cta">运行实验</button>
        </form>
        {e.category === 9 &&
          outputs.length > 0 &&
          outputs.every((v) => Number.isFinite(+v)) && (
            <div className="ruler">
              {outputs.map((v, k) => (
                <div key={k}>
                  {k ? "修复" : "Bug"} · {v} px
                  <div
                    style={{
                      height: 12,
                      background: k ? "#31b078" : "#ee5245",
                      width:
                        (+v / Math.max(1, ...outputs.map(Number))) * 100 + "%",
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        {outputs.length > 0 && (
          <>
            <output aria-live="polite">{visible(outputs[tab])}</output>
            <p className="comparison">
              {outputs[0] === outputs[1]
                ? "两个版本结果相同"
                : (tab ? "Bug 版本" : "修复版本") +
                  " → " +
                  visible(outputs[1 - tab])}
            </p>
          </>
        )}
      </div>
      <p className="hint">
        {simulation(i) ? "简化模拟" : "浏览器实测"} ·
        可修改输入，切换版本时保留本次结果。
      </p>
    </>
  );
}
