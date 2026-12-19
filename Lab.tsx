/// <reference types="vite/client" />
import { useEffect, useRef, useState } from "react";
import {
  Bug,
  Wrench,
  CodeXml,
  BookOpen,
  FlaskConical,
  RotateCcw,
  X,
  LoaderCircle,
} from "lucide-react";
import { Playground } from "./Experiment";
import refs from "./references";
import { catalog, serial, simulation } from "./catalog";
import { exhibits } from "./logic";
import source from "./logic.ts?raw";
import { Art } from "./Art";

function Demo({ i, fixed }: { i: number; fixed: boolean }) {
  const mode = fixed ? "fix" : "bug";
  const [v, input] = useState(
    ["", "", "2000-01-01", "", "", "", "123456789012345678"][i],
  );
  const [out, show] = useState("");
  const [busy, wait] = useState(false);
  const [log, append] = useState<string[]>([]);
  const composing = useRef(false),
    seq = useRef(0),
    timers = useRef<number[]>([]);
  function after(ms: number, fn: () => void) {
    timers.current.push(window.setTimeout(fn, ms));
  }
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  function pay() {
    if (!exhibits[1][mode](busy)) return;
    wait(true);
    const n = ++seq.current;
    append((list) => [...list, "模拟订单 #00" + n]);
    after(1000, () => wait(false));
  }
  function send(key: string, ime: boolean, msg: string) {
    if (msg.trim() && exhibits[3][mode](key, ime)) {
      append((l) => [...l, "已发送：" + msg]);
      input("");
      return true;
    }
    return false;
  }
  function request(ok: boolean) {
    show("加载中…");
    wait(true);
    after(700, () => {
      show(exhibits[4][mode](ok));
      wait(false);
    });
  }
  function search(q: string, delay = q.length === 1 ? 1400 : 250) {
    input(q);
    const n = ++seq.current;
    if (!q) {
      show("");
      return;
    }
    show("搜索中…");
    after(delay, () => {
      append((l) => [...l, "#" + n + " 「" + q + "」返回 · " + delay + " ms"]);
      if (exhibits[5][mode](n, seq.current)) show("搜索结果：" + q);
    });
  }
  const [a, setA] = useState("0.1"),
    [b, setB] = useState("0.2");
  const [zone, change] = useState(8);
  const amount = (n: string, update: (s: string) => void, label: string) => (
    <input
      aria-label={label}
      className="amount"
      inputMode="decimal"
      value={n}
      onChange={(e) => {
        if (/^\d{0,6}(\.\d{0,2})?$/.test(e.target.value)) {
          update(e.target.value);
          show("");
        }
      }}
    />
  );
  return (
    <div className="demo">
      {
        [
          <>
            <p>输入两笔金额（元），点击计算。</p>
            <div className="row">
              {amount(a, setA, "第一笔")} + {amount(b, setB, "第二笔")}
              <button
                className="cta"
                disabled={!a || !b || isNaN(+a + +b)}
                onClick={() => show(String(exhibits[0][mode](+a, +b)))}
              >
                计算
              </button>
            </div>
          </>,
          <>
            <p>在一秒内双击付款。这里只生成虚构订单。</p>
            <button className="cta" disabled={busy && fixed} onClick={pay}>
              模拟付款 ¥ 9.90
            </button>
            <p>
              订单数量：{log.length} {busy ? "· 处理中…" : ""}
            </p>
          </>,
          <>
            <p>选择生日，再切换到 UTC−8。</p>
            <div className="row">
              <input
                type="date"
                aria-label="生日"
                value={v}
                onChange={(e) => input(e.target.value)}
              />
              <select
                aria-label="模拟时区"
                value={zone}
                onChange={(e) => change(+e.target.value)}
              >
                {[8, 0, -8].map((z) => (
                  <option key={z} value={z}>
                    UTC{z > 0 ? "+" : ""}
                    {z}
                  </option>
                ))}
              </select>
            </div>
            <output>
              显示生日：{i === 2 && v && exhibits[2][mode](v, zone)}
            </output>
          </>,
          <>
            <p>用拼音输入并按回车选词，或点击按钮模拟选词。普通回车发送。</p>
            <div className="row">
              <input
                aria-label="消息"
                placeholder="输入消息"
                value={v}
                onChange={(e) => input(e.target.value)}
                onCompositionStart={() => (composing.current = true)}
                onCompositionEnd={() => (composing.current = false)}
                onKeyDown={(e) =>
                  send(
                    e.key,
                    e.nativeEvent.isComposing || composing.current,
                    e.currentTarget.value,
                  )
                }
              />
              <button
                className="cta"
                onClick={() => {
                  if (!send("Enter", true, "nihao")) input("你好");
                }}
              >
                模拟 nihao + 回车
              </button>
            </div>
            <p>已发送 {log.length} 条</p>
          </>,
          <>
            <p>模拟请求失败，观察 700 毫秒后界面是否退出加载。</p>
            <div className="row">
              <button
                className="cta"
                disabled={busy || out === "加载中…"}
                onClick={() => request(false)}
              >
                模拟请求失败
              </button>
              <button
                disabled={busy || out === "加载中…"}
                onClick={() => request(true)}
              >
                重试成功请求
              </button>
            </div>
            {!busy && out === "加载中…" && <p>网络日志：请求已失败（500）</p>}
          </>,
          <>
            <p>快速输入两个字符。单字请求慢，后续请求快。</p>
            <div className="row">
              <input
                aria-label="关键词"
                placeholder="搜索关键词"
                value={v}
                onChange={(e) => search(e.target.value)}
              />
              <button
                className="cta"
                onClick={() => {
                  search("猫");
                  after(100, () => search("猫咪"));
                }}
              >
                模拟连续搜索
              </button>
            </div>
          </>,
          <>
            <p>使用虚构的长 ID，观察存储后的尾数。请勿填写真实证件号。</p>
            <div className="row">
              <input
                aria-label="虚构 ID"
                value={v}
                inputMode="numeric"
                onChange={(e) => {
                  if (/^\d{0,24}$/.test(e.target.value)) {
                    input(e.target.value);
                    show("");
                  }
                }}
              />
              <button
                className="cta"
                disabled={!v}
                onClick={() => show(exhibits[6][mode](v))}
              >
                存储 ID
              </button>
            </div>
          </>,
        ][i]
      }
      {out && (
        <output aria-live="polite">
          {out === "加载中…" && <LoaderCircle className="spin" />}
          {out}
        </output>
      )}
      {log.map((l, j) => (
        <p key={j}>{l}</p>
      ))}
    </div>
  );
}
const tabs = ["Bug 版本", "修复版本", "源代码对比", "原理讲解", "自动化测试"];
export function Lab({
  i,
  items,
  close,
}: {
  i: number;
  items: number[];
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
    return () => dialog.current?.close();
  }, []);
  const [tab, set] = useState(0),
    [round, reset] = useState(0);
  const [name, , desc, tag, why, fix, tests] = catalog[i];
  const order = items.includes(i) ? items : catalog.map((_, j) => j);
  const pos = order.indexOf(i);
  const reference = refs[i + 1];
  const code =
    i >= 7
      ? []
      : source
          .split(/\r?\n  \{\r?\n/)
          [i + 1].split(/\r?\n  \},/)[0]
          .trim()
          .split(/,\r?\n    fix: /);
  return (
    <dialog
      aria-label={name}
      ref={dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <article>
        <div className={"labhead bg" + (i % 7)}>
          <Art id={i + 1} />
          <div>
            <small>
              NO. {serial(i)} / {tag} ·{" "}
              {simulation(i) ? "简化模拟" : "浏览器实测"}
            </small>
            <h2>{name}</h2>
          </div>
          <button className="icon" aria-label="关闭" onClick={close}>
            <X />
          </button>
        </div>
        <div className="tabs">
          {[Bug, Wrench, CodeXml, BookOpen, FlaskConical].map((Icon, j) => (
            <button
              key={j}
              aria-pressed={tab === j}
              onClick={() => {
                set(j);
                reset(0);
              }}
            >
              <Icon />
              {tabs[j]}
            </button>
          ))}
        </div>
        <section>
          {i >= 7 && tab !== 3 ? (
            <Playground i={i} tab={tab} />
          ) : tab < 2 ? (
            <>
              <div className="row">
                <strong>{desc}</strong>
                <button className="reset" onClick={() => reset(round + 1)}>
                  <RotateCcw />
                  重置
                </button>
              </div>
              <Demo key={tab + "-" + round} i={i} fixed={tab === 1} />
            </>
          ) : tab === 2 ? (
            code.map((t, j) => (
              <div key={j}>
                <b>{tabs[j]}</b>
                <pre>
                  {t
                    .replace(/^bug: /, "")
                    .replace(/,$/, "")
                    .replaceAll("\n      ", "\n  ")}
                </pre>
              </div>
            ))
          ) : tab === 3 ? (
            <>
              <b>为什么会出错？</b>
              <p>{why}</p>
              <b>如何修复？</b>
              <p>{fix}</p>
              {reference && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={reference[1]}
                >
                  延伸阅读 · {reference[0]} ↗
                </a>
              )}
            </>
          ) : (
            <>
              <p>对两个版本运行相同的断言，检查是否符合预期。</p>
              <button className="cta" onClick={() => reset(round + 1)}>
                运行测试
              </button>
              {round > 0 && (
                <div key={round}>
                  <p>
                    第 {round} 轮 · {tests.length} 组用例
                  </p>
                  {tests.map(([args, expected], j) => (
                    <div className="case" key={j}>
                      输入 {JSON.stringify(args)} → 预期{" "}
                      {JSON.stringify(expected)}
                      {(["bug", "fix"] as const).map((m, n) => {
                        const result = Reflect.apply(
                          exhibits[i][m] as Function,
                          null,
                          args,
                        );
                        const pass = Object.is(result, expected);
                        return (
                          <div key={m} className={pass ? "pass" : "fail"}>
                            {tabs[n]} · {pass ? "通过" : "失败"}　
                            {JSON.stringify(result)}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
        {order.length > 1 && (
          <div className="pager">
            <button
              onClick={() =>
                location.replace(
                  "#bug-" +
                    (order[(pos + order.length - 1) % order.length] + 1),
                )
              }
            >
              ← 上一件
            </button>
            <span>
              {pos + 1} / {order.length}
            </span>
            <button
              onClick={() =>
                location.replace(
                  "#bug-" + (order[(pos + 1) % order.length] + 1),
                )
              }
            >
              下一件 →
            </button>
          </div>
        )}
      </article>
    </dialog>
  );
}
