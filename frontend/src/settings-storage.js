function controlValue(control) {
  if (control.type === "checkbox") return control.checked;
  if (control.type === "number") return control.valueAsNumber;
  return control.value;
}

function validValue(control, value) {
  if (control.type === "checkbox") return typeof value === "boolean";
  if (control.tagName === "SELECT") {
    return typeof value === "string" && [...control.options].some((option) => option.value === value);
  }
  if (control.type === "number") {
    return (
      Number.isInteger(value) &&
      (control.min === "" || value >= Number(control.min)) &&
      (control.max === "" || value <= Number(control.max))
    );
  }
  throw new Error(`Unsupported settings control: ${control.id}`);
}

export function rememberControls(key, ids, onError) {
  try {
    localStorage.removeItem(key);
  } catch {}
  const controls = ids.map((id) => document.getElementById(id)).filter(Boolean);
  const values = {};
  for (const control of controls) {
    values[control.id] = controlValue(control);
    control.chipsApi?.sync();
  }
  function save() {
    for (const control of controls) {
      const value = controlValue(control);
      if (validValue(control, value)) values[control.id] = value;
    }
    document.dispatchEvent(new Event("nihon:settings-changed"));
  }
  for (const control of controls) {
    control.addEventListener("change", () => {
      if (!validValue(control, controlValue(control))) {
        onError("Enter a valid value to save this setting.");
        return;
      }
      save();
    });
    if (control.type === "number")
      control.addEventListener("input", () => {
        if (validValue(control, controlValue(control))) save();
      });
  }
  return { save };
}
