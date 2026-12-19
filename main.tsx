import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Bookmark,
  Moon,
  Sun,
  Dices,
  Layers,
  Database,
  Clock3,
  MousePointerClick,
  Waypoints,
  LayoutGrid,
  List,
  ArrowUpRight,
  Ruler,
  Server,
  CodeXml,
  Boxes,
  Languages,
  Globe,
  Cpu,
  X,
} from "lucide-react";
import { catalog, categories, serial } from "./catalog";
import { Art } from "./Art";
import { Lab } from "./Lab";
import "./style.css";
const route = () =>
  catalog.findIndex((_, i) => location.hash === "#bug-" + (i + 1));
function App() {
  const [current, select] = useState(route);
  const [dark, theme] = useState(localStorage.theme === "dark");
  const [saved, save] = useState<number[]>(() =>
    JSON.parse(localStorage.bugs || "[]"),
  );
  const [only, filter] = useState(false),
    [cat, category] = useState(0),
    [q, query] = useState(""),
    [list, layout] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function hash() {
      select(route());
    }
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        field.current?.focus();
      }
    }
    window.addEventListener("hashchange", hash);
    window.addEventListener("keydown", key);
  }, []);
  function clear() {
    filter(false);
    query("");
    category(0);
  }
  function open(i: number) {
    location.hash = "bug-" + (i + 1);
  }
  const items = catalog
    .map((_, i) => i)
    .filter(
      (i) =>
        (!only || saved.includes(i)) &&
        (!cat || cat === catalog[i][1]) &&
        [
          ...catalog[i].slice(0, 4),
          categories[catalog[i][1]],
          serial(i),
          "#bug-" + (i + 1),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    );
  const count = (c: number) =>
    catalog.filter((v, j) => (!c || v[1] === c) && (!only || saved.includes(j)))
      .length;
  return (
    <div className={dark ? "dark app" : "app"}>
      <header>
        <nav>
          <button className="brand" onClick={clear}>
            <Art id={-1} />
            BugMuseum
          </button>
          <label>
            <Search />
            <input
              ref={field}
              type="search"
              aria-label="搜索展品"
              placeholder="搜索展品..."
              value={q}
              onChange={(e) => query(e.target.value)}
            />
            {!q && <kbd>Ctrl K</kbd>}
          </label>
          <button
            className="saved"
            aria-pressed={only}
            onClick={() => {
              clear();
              filter(!only);
            }}
          >
            <Bookmark fill={only ? "currentColor" : "none"} />
            <span>我的收藏</span>
            {saved.length > 0 && saved.length}
          </button>
          <button
            className="icon"
            aria-label="切换主题"
            onClick={() => {
              localStorage.theme = dark ? "light" : "dark";
              theme(!dark);
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </nav>
      </header>
      <main>
        <div className="hero">
          <div>
            <h1>
              互联网 <em>Bug</em> 博物馆
            </h1>
            <p>一个你可以亲手把程序搞崩的博物馆。</p>
            <button
              className="cta"
              disabled={!items.length}
              onClick={() =>
                open(items[Math.floor(Math.random() * items.length)])
              }
            >
              <Dices />
              随机体验
            </button>
          </div>
          <Art id={0} />
        </div>
        <div className="toolbar">
          <select
            aria-label="分类"
            className="mobileFilter"
            value={cat}
            onChange={(e) => category(+e.target.value)}
          >
            {categories.map((c, i) => (
              <option key={i} value={i}>
                {i === 0 && only ? "我的收藏" : c}({count(i)})
              </option>
            ))}
          </select>
          <div className="filters">
            {[
              Layers,
              Database,
              Waypoints,
              Clock3,
              MousePointerClick,
              Boxes,
              Languages,
              Globe,
              Cpu,
              Ruler,
              Server,
              CodeXml,
            ].map((Icon, i) => (
              <button
                key={i}
                aria-pressed={cat === i}
                onClick={() => category(i)}
              >
                <Icon />
                {i === 0 && only ? "我的收藏" : categories[i]}
                <small>{count(i)}</small>
              </button>
            ))}
          </div>
          <div className="switch">
            {[LayoutGrid, List].map((Icon, i) => (
              <button
                key={i}
                aria-label={i ? "列表视图" : "网格视图"}
                aria-pressed={list === !!i}
                onClick={() => layout(!!i)}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
        {(q || only || cat !== 0) && (
          <div className="results">
            找到 {items.length} 件展品 <button onClick={clear}>清除筛选</button>
          </div>
        )}
        <div className={list ? "grid list" : "grid"}>
          {items.map((i) => {
            const [name, , desc, tag] = catalog[i],
              has = saved.includes(i);
            return (
              <div key={i} className="card">
                <button className="entry" onClick={() => open(i)}>
                  <div className={"cover bg" + (i % 7)}>
                    <small>NO. {serial(i)}</small>
                    <Art id={i + 1} />
                  </div>
                  <div className="copy">
                    <h2>
                      {name}
                      <ArrowUpRight />
                    </h2>
                    <p>{desc}</p>
                    <span>{tag}</span>
                  </div>
                </button>
                <button
                  aria-label={(has ? "取消收藏" : "收藏") + name}
                  aria-pressed={has}
                  className="mark icon"
                  onClick={() => {
                    let next = has
                      ? saved.filter((n) => n !== i)
                      : [...saved, i];
                    save(next);
                    localStorage.bugs = JSON.stringify(next);
                  }}
                >
                  <Bookmark fill={has ? "currentColor" : "none"} />
                </button>
              </div>
            );
          })}
        </div>
        {!items.length && (
          <div className="empty">
            <p>
              {only && !saved.length
                ? "还没有收藏，点击展品右上角的书签即可收藏。"
                : "没有找到匹配的展品"}
            </p>
            <button onClick={clear}>
              <X />
              清除筛选
            </button>
          </div>
        )}
        <footer>
          BugMuseum　 /　 A museum of bugs you can actually play with.
        </footer>
      </main>
      {current >= 0 && (
        <Lab
          key={current}
          items={items}
          i={current}
          close={() => {
            history.replaceState(null, "", location.pathname + location.search);
            select(-1);
          }}
        />
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
