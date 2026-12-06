// Legacy flows accept confirmations; dedicated dialog tests exercise each choice.
export async function acceptStudyDialogs(page) {
  await page.addInitScript(() => {
    new MutationObserver(() => {
      document.querySelectorAll(".study-confirm-dialog[open]").forEach((dialog) => {
        dialog.querySelector(".study-pills button:nth-child(2)")?.click();
      });
    }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
  });
}

export function toolPage(page) {
  return page;
}

export async function toggleTheme(page) {
  const picker = page.locator(".study-palette");
  if (await picker.getAttribute("open") === null) await picker.locator("summary").click();
  await page.locator("#themeButton, #themeCycleBtn").first().click();
}
