const TURKISH_AND_PUNCT_CHARS = [
  "ş",
  "Ş",
  "ı",
  "I",
  "İ",
  "ğ",
  "Ğ",
  "ü",
  "Ü",
  "ö",
  "Ö",
  "Ç",
  "ç",
  "(",
  ")",
  "/",
  ":",
  ",",
  "!",
] as const;

const ASCII_REPLACEMENTS = [
  "s",
  "s",
  "i",
  "i",
  "i",
  "g",
  "g",
  "u",
  "u",
  "o",
  "o",
  "c",
  "c",
  "",
  "",
  "_",
  "_",
  "",
  "",
];

const replaceAll = (
  value: string,
  find: string,
  replace: string
): string => {
  if (!find) {
    return value;
  }
  return value.split(find).join(replace);
};

const replaceArray = (
  value: string,
  find: readonly string[],
  replace: readonly string[]
): string => {
  let result = value;
  const limit = Math.min(find.length, replace.length);
  for (let i = 0; i < limit; i++) {
    result = replaceAll(result, find[i], replace[i]);
  }
  return result;
};

const removeLastChar = (value: string, removeCount = 1): string => {
  if (removeCount <= 0) {
    return value;
  }
  return value.slice(0, value.length - removeCount);
};

const encode = (value: string): string => encodeURIComponent(value);

const decode = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const stripTags = (value: string): string =>
  value.replace(/<\/?[^>]+>/gi, "");

const removeScriptTags = (value: string): string =>
  value.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");

const convertSEOUrl = (value: string): string => {
  let slug = stripTags(value).toLowerCase().trim();
  slug = replaceAll(slug, "'", "");
  slug = replaceArray(slug, TURKISH_AND_PUNCT_CHARS, ASCII_REPLACEMENTS);
  slug = slug.replace(/[^-\w\s]/g, "");
  slug = slug.replace(/^\s+|\s+$/g, "");
  slug = slug.replace(/[-\s]+/g, "-");
  return slug;
};

const convertKey = (value: string): string =>
  encodeURIComponent(convertSEOUrl(value));

const toCapitalizeCase = (value: string): string => {
  if (!value) {
    return value;
  }
  return value
    .split(" ")
    .map((word) =>
      word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word
    )
    .join(" ");
};

const isJson = (value: string): boolean => {
  if (typeof value !== "string" || value.trim() === "") {
    return false;
  }

  try {
    const parsed: unknown = JSON.parse(value);
    return typeof parsed === "object" && parsed !== null;
  } catch {
    return false;
  }
};

export const StringLibrary = {
  replaceAll,
  replaceArray,
  removeLastChar,
  removeScriptTags,
  encode,
  decode,
  convertKey,
  stripTags,
  convertSEOUrl,
  toCapitalizeCase,
  isJson,
};