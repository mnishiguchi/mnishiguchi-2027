const { expect, test } = require("@playwright/test");

test("homepage preserves the original content and completes the line drawing", async ({
  page,
}) => {
  const stylesheetStatuses = [];

  page.on("response", (response) => {
    if (response.request().resourceType() === "stylesheet") {
      stylesheetStatuses.push(response.status());
    }
  });

  await page.goto("/");

  await expect(page).toHaveTitle("Masatoshi Nishiguchi");
  await expect(page.locator(".portfolio__name")).toHaveText(
    "Masatoshi Nishiguchi",
  );
  await expect(page.getByRole("link", { name: "Software Engineer" })).toHaveAttribute(
    "href",
    "https://github.com/mnishiguchi",
  );
  await expect(
    page.locator("h1").getByRole("link", { name: "Nerves" }),
  ).toHaveAttribute("href", "https://github.com/nerves-project");
  await expect(page.getByRole("link", { name: "闘魂" })).toHaveAttribute(
    "href",
    "https://autoracex.connpass.com",
  );
  await expect(page.locator(".portfolio__copy")).toContainText(
    "I enjoy software engineering, particularly coding with Ruby, Elixir and Nerves.",
  );
  await expect(page.locator(".portfolio__copy")).toContainText(
    "Much of their work helped increase my skills and knowledge.",
  );
  await expect(page.getByText("心より感謝申し上げます。")).toBeVisible();
  await expect(page.getByRole("link", { name: "Code" })).toHaveAttribute(
    "href",
    "https://github.com/mnishiguchi",
  );
  await expect(page.getByRole("link", { name: "Resume" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/mnishiguchi",
  );
  await expect(page.getByRole("link", { name: "Qiita" })).toHaveAttribute(
    "href",
    "https://qiita.com/mnishiguchi",
  );
  await expect(page.getByRole("link", { name: "dev.to" })).toHaveAttribute(
    "href",
    "https://dev.to/mnishiguchi",
  );
  await expect(page.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/mnishiguchi",
  );
  await expect(page.getByRole("link", { name: "Github" })).toHaveAttribute(
    "href",
    "https://github.com/mnishiguchi",
  );
  await expect(page.getByRole("link", { name: "Livebook" })).toHaveAttribute(
    "href",
    "https://livebook.dev/run/?url=https%3A%2F%2Fgithub.com%2Fmnishiguchi%2Flivebooks%2Fblob%2Fmain%2Fnotebooks%2Findex.livemd",
  );

  const portrait = page.locator(".mn-svg-line-drawing__img");
  await expect(portrait).toBeVisible();
  await expect
    .poll(() => portrait.evaluate((image) => image.naturalWidth))
    .toBeGreaterThan(0);
  await expect(page.locator(".mn-svg-line-drawing__svg")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  expect(stylesheetStatuses).toEqual([200, 200, 200]);
});
