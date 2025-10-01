// Server-side polyfills
if (typeof window === 'undefined') {
  (global as any).window = {};
  (global as any).document = {
    createElement: () => ({
      setAttribute: () => {},
      getElementsByTagName: () => [],
      parentNode: {
        insertBefore: () => {}
      }
    }),
    getElementsByTagName: () => [],
    querySelector: () => null,
    querySelectorAll: () => [],
    documentElement: {
      style: {},
    }
  };

  (global as any).IntersectionObserver = class IntersectionObserver {
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  (global as any).ErrorEvent = class ErrorEvent extends Error {
    constructor(type: string, errorEventInitDict?: {message: string}) {
      super(errorEventInitDict?.message);
      this.type = type;
    }
    type: string;
  };
}
