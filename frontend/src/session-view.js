// @ts-check

/**
 * @param {{
 *   settings: Element & { open?: boolean },
 *   play: Element[],
 *   results: Element,
 *   start: Element,
 *   setup?: Element[],
 *   keepResults?: Element[],
 *   footer?: boolean,
 *   openOnSetup?: boolean,
 *   setupContainer?: Element,
 *   replay?: () => void
 * }} config
 */
export function createSessionView({
  settings,
  play,
  results,
  start,
  setup = [],
  keepResults = [],
  footer = false,
  openOnSetup = true,
  setupContainer = settings,
  replay,
}) {
  const startLine = document.createElement("div");
  startLine.className = "start-line";
  /** @type {Element} */
  let setupPanel = setupContainer;
  if (footer) {
    setupPanel = document.createElement("section");
    setupPanel.className = "session-setup";
    setupContainer.before(setupPanel);
    setupPanel.append(setupContainer, startLine);
  } else setupContainer.after(startLine);
  startLine.append(start);
  const setupElements = [setupPanel, startLine, ...setup];
  /** @param {"setup" | "play" | "results"} stage */
  function show(stage) {
    for (const element of setupElements) element.hidden = stage !== "setup";
    for (const element of play) element.hidden = stage !== "play";
    for (const element of keepResults) element.hidden = stage === "setup";
    results.hidden = stage !== "results";
    if (stage === "setup") settings.open = openOnSetup;
  }
  show("setup");
  return {
    start() {
      show("play");
    },
    setup() {
      show("setup");
    },
    finish() {
      show("results");
      results.querySelector(".replay-actions")?.remove();
      const actions = document.createElement("div");
      actions.className = "replay-actions";
      const again = document.createElement("button");
      again.type = "button";
      again.className = start.className;
      again.dataset.playAgain = "";
      again.textContent = replay ? "Play again" : "Practice again";
      again.addEventListener(
        "click",
        replay ||
          (() => {
            show("setup");
            start.focus();
          }),
      );
      actions.append(again);
      if (replay) {
        const change = document.createElement("button");
        change.type = "button";
        change.dataset.changeSettings = "";
        change.textContent = "Change settings";
        change.addEventListener("click", () => {
          show("setup");
          settings.open = true;
          settings.querySelector("summary")?.focus();
        });
        actions.prepend(change);
      }
      results.append(actions);
    },
  };
}
