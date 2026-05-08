class EventEmitter<Events extends Record<string, any[]>> {
  private events: Map<string, Set<(...args: any[]) => any>> = new Map();
  private subscriptions: Map<
    object,
    { eventName: string; callback: (...args: any[]) => any }
  > = new Map();

  subscribe<K extends keyof Events>(
    eventName: K & string,
    callback: (...args: Events[K]) => any,
  ): { unsubscribe: () => void } {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }
    const callbacks = this.events.get(eventName)!;
    callbacks.add(callback);

    const subscription = { unsubscribe: () => {} };
    this.subscriptions.set(subscription, { eventName, callback });

    subscription.unsubscribe = () => {
      const sub = this.subscriptions.get(subscription);
      if (!sub) return;
      const arr = this.events.get(sub.eventName);
      if (arr) {
        arr.delete(sub.callback);
      }
      this.subscriptions.delete(subscription);
    };

    return subscription;
  }

  emit<K extends keyof Events>(eventName: K & string, args: Events[K]): any[] {
    const callbacks = this.events.get(eventName) || new Set();
    const results: any[] = [];
    for (const cb of callbacks) {
      results.push(cb(...args));
    }
    return results;
  }
}
