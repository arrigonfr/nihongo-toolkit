const prefix = "nihon:guest-settings:";

function reportStorageError(error) {
  console.warn("Guest settings storage failed.", error);
  let notice = document.getElementById("guestSettingsError");
  if (!notice) {
    notice = document.createElement("p");
    notice.id = "guestSettingsError";
    notice.className = "study-storage-notice";
    notice.setAttribute("role", "alert");
    document.body.append(notice);
  }
  notice.textContent = "Settings could not be saved or restored on this device.";
}

export function readGuestSettings(tool) {
  try {
    const raw = localStorage.getItem(prefix + tool);
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid guest settings.");
    return value;
  } catch (error) {
    reportStorageError(error);
    return null;
  }
}

export function writeGuestSettings(tool, value) {
  try {
    localStorage.setItem(prefix + tool, JSON.stringify(value));
  } catch (error) {
    reportStorageError(error);
  }
}

export function clearGuestSettings(tool) {
  try {
    localStorage.removeItem(prefix + tool);
    return true;
  } catch (error) {
    reportStorageError(error);
    return false;
  }
}
