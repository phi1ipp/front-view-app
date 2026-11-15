const filenameFromDisposition = (header: string | null): string | undefined => {
  if (!header) {
    return undefined;
  }

  const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(header);
  if (!match) {
    return undefined;
  }

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
};

export const downloadFromUrl = async (
  url: string,
  fallbackFilename: string
): Promise<void> => {
  const response = await fetch(url, { credentials: 'include' });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const filename =
    filenameFromDisposition(response.headers.get('Content-Disposition')) ?? fallbackFilename;
  const blob = await response.blob();
  const objectUrl = window.URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(objectUrl);
};
