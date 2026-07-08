export function readSearchParam(
  searchParams: URLSearchParams,
  names: readonly string[],
): string | null {
  for (const name of names) {
    const value = searchParams.get(name)?.trim();

    if (value) {
      return value;
    }
  }

  return null;
}
