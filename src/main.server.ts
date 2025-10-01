import 'zone.js/node';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// Server-side polyfills
if (typeof window === 'undefined') {
  (global as any).window = {};
}

if (typeof document === 'undefined') {
  (global as any).document = {
    querySelector: () => null,
    createElement: () => ({}),
  };
}

if (typeof IntersectionObserver === 'undefined') {
  (global as any).IntersectionObserver = class IntersectionObserver {
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

const bootstrap = () => bootstrapApplication(AppComponent, config);

export default bootstrap;
