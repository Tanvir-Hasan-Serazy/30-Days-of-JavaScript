function compactObject(obj: any): any {
  const compacted: any = {};

  if (obj === null) return null;

  if (Array.isArray(obj)) return obj.filter(Boolean).map(compactObject);

  if (typeof obj !== "object") return obj;

  for (const key in obj) {
    let value = compactObject(obj[key]);
    if (value) compacted[key] = value;
  }

  return compacted;
}
