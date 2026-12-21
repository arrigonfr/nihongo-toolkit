import "./install-instructions.css";

const instructions = `<p>Menu names can vary by browser and version. This adds a shortcut or web app; it does not make the tools available offline.</p>
<details><summary>iPhone or iPad · Safari</summary><ol><li>Open this website in Safari.</li><li>Tap Share, then Add to Home Screen. You may need to scroll or edit the actions list.</li><li>If offered, turn on Open as Web App, then tap Add.</li></ol></details>
<details><summary>Android · Chrome</summary><ol><li>Open this website in Chrome.</li><li>Tap the three-dot menu, then Add to Home screen.</li><li>Choose Install or Create shortcut, as offered, and confirm.</li></ol></details>
<details><summary>Mac · Safari</summary><ol><li>Open this website in Safari.</li><li>Choose File → Add to Dock, then confirm.</li></ol></details>
<details><summary>Windows, Mac or Linux · Chrome or Edge</summary><ol><li>Open this website in Chrome or Edge.</li><li>In Chrome, look under the three-dot menu for Save and share → Install page as app or Create shortcut. In Edge, choose Apps → Install this site as an app.</li><li>Confirm the browser's prompt. Available options vary by browser and system.</li></ol></details>`;

export function mountInstallInstructions(container) {
  container.innerHTML = instructions;
}

export function mountInstallDialog(button, dialog) {
  mountInstallInstructions(dialog.querySelector("[data-install-instructions]"));
  button.addEventListener("click", () => dialog.showModal());
  dialog.querySelector("[data-install-close]").addEventListener("click", () => dialog.close());
}
