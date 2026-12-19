# BugMuseum · 互联网 Bug 博物馆

> **A museum of bugs you can actually play with.**  
> 一个你可以亲手把程序搞崩的博物馆。

**[在线试玩](https://wjerry07.github.io/BugMuseum/)** · [从「消失的钱」开始](https://wjerry07.github.io/BugMuseum/#bug-1) · [浏览全部展品](CATALOG.md)

![BugMuseum 首页](preview.png)

现有 **128 件展品，11 个分类**。[查看完整馆藏与触发方法](CATALOG.md)。输入三位编号可快速定位，筛选后可用上一件和下一件在选定范围内漫游。

从「消失的钱」开始，点击 **计算**，看看 0.1 + 0.2 的结果。换到 **修复版本** 再算一遍，然后打开 **源代码对比** 和 **原理讲解**。进入 **自动化测试**，用同一组输入验证两个版本。Bug 版本出现红色失败是预期现象。

## 最初的七件展品

| 展品 | 复现方法 | 修复思路 |
| --- | --- | --- |
| #bug-1 消失的钱 | 计算 0.1 + 0.2 | 用整数分相加 |
| #bug-2 薛定谔的订单 | 双击模拟付款 | 提交期间阻止重复操作 |
| #bug-3 穿越时空 | 选择 UTC−8 | 保留日历日期 |
| #bug-4 中文输入法刺客 | 模拟拼音选词 | 检查输入法合成状态 |
| #bug-5 永远加载中 | 模拟请求失败 | 显式切换到错误状态 |
| #bug-6 最后的搜索结果 | 模拟连续搜索 | 丢弃旧响应 |
| #bug-7 消失的身份证号 | 存储虚构长 ID | 用字符串保存 |

打开任意展品即可复制地址栏链接。收藏和主题保存在本机。所有演示都在浏览器中运行，没有真实订单或外部数据请求。请用虚构数据试玩。

## 本地开发

使用 Node.js 22.12+ 和 npm，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

## 构建与测试

```sh
npm run build
npm test
```

构建同时生成静态站点 `dist/` 和可以双击打开的 `BugMuseum.html`。Playwright 测试启动临时预览服务，默认使用本机 Google Chrome。也可先运行 `npx playwright install chromium` 并将环境变量 `BROWSER_CHANNEL` 设为 `chromium`。

## GitHub Pages

本站从 `gh-pages` 分支根目录发布。更新网站时，运行 `npm run build` 和 `npm test`，将 `dist/` 中的文件发布到该分支根目录，并保留空文件 `.nojekyll`。仅推送到 `main` 不会更新线上版本。

## 实测与模拟

浏览器实测直接调用 JavaScript、DOM 和 CSS 布局引擎。简化模拟只覆盖给定条件，SQL、Python、Java 和 C 展示原语言示例，实际运行的是本地 TypeScript 模型。历史案例仅复现一个相关机制。各条目按说明中的输入格式设计，修复示例不包含完整的生产环境校验。

## 添加展品

1. 在 experiments.ts 末尾的数组中追加条目，提供标题、分类、说明、成因、修复方法和两个版本的函数。保留既有顺序以维持编号和收藏。
2. 提供两组字符串输入及预期输出，第一组必须触发 Bug。源码面板从文件中提取两个函数，请沿用现有格式。
3. 在 catalog.ts 标注简化模拟，在 references.ts 补充可靠资料。原语言示例写入 native.ts。
4. 运行 npm run build 和 npm test。回归测试会访问全部展品、切换版本并执行断言。更新 CATALOG.md 对应分类。
