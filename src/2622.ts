type CacheEntry = {
  value: any;
  timeoutId: ReturnType<typeof setTimeout>;
};

interface TimeLimitedCacheType {
  cache: Map<any, CacheEntry>;
  set(key: any, value: any, duration: number): boolean;
  get(key: any): any;
  count(): number;
}

const TimeLimitedCache: { new (): TimeLimitedCacheType } = function (
  this: TimeLimitedCacheType,
): void {
  this.cache = new Map();
} as any;

TimeLimitedCache.prototype.set = function (
  this: TimeLimitedCacheType,
  key: any,
  value: any,
  duration: number,
): boolean {
  const alreadyExist = this.cache.get(key);
  if (alreadyExist) {
    clearTimeout(alreadyExist.timeoutId);
  }
  const timeoutId = setTimeout(() => {
    this.cache.delete(key);
  }, duration);

  this.cache.set(key, { value, timeoutId });
  return Boolean(alreadyExist);
};

TimeLimitedCache.prototype.get = function (
  this: TimeLimitedCacheType,
  key: any,
): any {
  if (this.cache.has(key)) {
    return this.cache.get(key)!.value;
  }
  return -1;
};

TimeLimitedCache.prototype.count = function (
  this: TimeLimitedCacheType,
): number {
  return this.cache.size;
};

export { TimeLimitedCache };
