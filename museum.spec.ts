import { test, expect } from "@playwright/test";
import { catalog } from "./catalog";
test("gallery", async ({ page: p }) => {
  await p.setViewportSize({ width: 1360, height: 930 });
  await p.goto("/");
  await expect(p.locator(".entry")).toHaveCount(catalog.length);
  await p.screenshot({ path: "preview.png" });
  await p.locator(".mark").first().click();
  await p.reload();
  await p.locator(".saved").click();
  await expect(p.locator(".entry")).toHaveCount(1);
  await p.locator(".saved").click();
  await p.locator("input").fill("薛定谔");
  await expect(p.locator(".entry")).toHaveCount(1);
  await p.locator(".entry").click();
  await p.keyboard.press("Escape");
  await expect(p.locator("dialog")).toHaveCount(0);
});
for (let i = 0; i < 7; i++)
  test(catalog[i][0], async ({ page: p }) => {
    await p.goto("/#bug-" + (i + 1));
    const click = (s: string) =>
      p.getByRole("button", { name: s, exact: true }).click();
    const demo = p.locator(".demo");
    for (const f of [false, true]) {
      if (f) await click("修复版本");
      switch (i) {
        case 0:
          await click("计算");
          await expect(p.locator("output")).toHaveText(
            f ? "0.3" : "0.30000000000000004",
          );
          break;
        case 1:
          await demo.locator("button").dblclick();
          await expect(demo).toContainText("订单数量：" + (f ? 1 : 2));
          break;
        case 2:
          await demo.locator("select").selectOption("-8");
          await expect(demo).toContainText(f ? "2000-01-01" : "1999-12-31");
          break;
        case 3:
          await click("模拟 nihao + 回车");
          await expect(demo).toContainText(f ? "已发送 0" : "已发送 1");
          break;
        case 4:
          await click("模拟请求失败");
          await expect(demo).toContainText(f ? "加载失败" : "网络日志");
          await expect(p.locator(".spin")).toHaveCount(f ? 0 : 1);
          break;
        case 5:
          await click("模拟连续搜索");
          await expect(demo).toContainText("1400 ms");
          await expect(p.locator("output")).toHaveText(
            f ? "搜索结果：猫咪" : "搜索结果：猫",
          );
          break;
        case 6:
          await click("存储 ID");
          await expect(p.locator("output")).toHaveText(
            f ? "123456789012345678" : "123456789012345680",
          );
      }
    }
    await click("源代码对比");
    await expect(p.locator("pre")).toHaveCount(2);
    await click("原理讲解");
    await expect(p.locator("section")).toContainText(catalog[i][4]);
    await click("自动化测试");
    await click("运行测试");
    await expect(p.locator(".fail")).toHaveCount(i === 6 ? 2 : 1);
    await expect(p.locator(".case .pass:last-child")).toHaveCount(
      catalog[i][6].length,
    );
  });
test("mobile", async ({ page: p }) => {
  await p.setViewportSize({ width: 375, height: 812 });
  await p.goto("/");
  await p.locator(".entry").first().waitFor();
  expect(await p.evaluate(() => document.body.scrollWidth)).toBe(375);
  await p.screenshot({ path: "test-results/mobile.png" });
  await p.locator(".entry").first().click();
  await p.locator("dialog").waitFor();
  await p.screenshot({ path: "test-results/lab.png" });
});
test("all extended experiments", async ({ page: p }) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("/#bug-8");
  await p.locator("dialog").waitFor();
  const failures = await p.evaluate(async (count) => {
    const problems: string[] = [];
    const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 5));
    const click = async (selector: string, n = 0) => {
      const button = document.querySelectorAll<HTMLButtonElement>(selector)[n];
      if (!button) throw Error(location.hash + " " + selector);
      button.click();
      await tick();
    };
    for (let i = 8; i <= count; i++) {
      if (location.hash !== "#bug-" + i) throw Error("Navigation failed " + i);
      await click(".demo .cta");
      const bug = document.querySelector("output")?.textContent;
      await click(".tabs button", 1);
      const fix = document.querySelector("output")?.textContent;
      if (bug === fix || !fix) problems.push(i + " same output " + bug);
      await click(".tabs button", 2);
      if (document.querySelectorAll("pre").length !== 2)
        problems.push(i + " code missing");
      await click(".tabs button", 3);
      if (!document.querySelector("section p"))
        problems.push(i + " missing explanation");
      await click(".tabs button", 4);
      await click("section .cta");
      if (
        document.querySelectorAll(".case .pass:last-child").length !== 2 ||
        !document.querySelector(".case:first-of-type .fail")
      )
        problems.push(i + " " + document.querySelector("section")?.innerText);
      await click(".pager button", 1);
    }
    return problems;
  }, catalog.length);
  expect([...errors, ...failures]).toEqual([]);
});
