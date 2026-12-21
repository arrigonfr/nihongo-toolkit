export function mountSessionAccessibility(button, fieldset, onChange = (_event) => {}) {
  const marker = document.createComment("Accessibility settings");
  fieldset.before(marker);
  const dialog = document.createElement("dialog");
  dialog.className = "study-confirm-dialog session-accessibility-dialog ui-panel";
  dialog.setAttribute("aria-label", "Accessibility settings");
  dialog.dataset.i18nAttr = "";
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Close";
  dialog.append(close);
  document.body.append(dialog);
  button.addEventListener("click", () => {
    dialog.prepend(fieldset);
    dialog.showModal();
    close.focus();
  });
  dialog.addEventListener("change", onChange);
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    marker.after(fieldset);
    button.focus();
  });
}
