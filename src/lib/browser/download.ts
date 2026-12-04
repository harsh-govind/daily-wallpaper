function isTouchDevice() {
  return navigator.maxTouchPoints > 0 && /iPhone|iPad|Android/.test(navigator.userAgent);
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}

export async function saveFile(blob: Blob, fileName: string) {
  const file = new File([blob], fileName, { type: blob.type });

  if (isTouchDevice() && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (error) {
      if (isAbortError(error)) {
        return;
      }
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
