export const formatGameText = (
  template: string,
  replacements: Record<string, string | number>,
): string =>
  Object.entries(replacements).reduce(
    (acc, [key, val]) => acc.replace(new RegExp(`{${key}}`, "g"), String(val)),
    template,
  );
