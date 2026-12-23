export default async function run(page) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(2600);
  await page.screenshot({ path: ".final-dark-hero.png" });
  await page.evaluate(() => {
    document.documentElement.setAttribute("data-theme", "light");
  });
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    document.getElementById("tech")?.scrollIntoView({ block: "start" });
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: ".final-light-tech.png" });
  return { consoleErrors: "see report" };
}
