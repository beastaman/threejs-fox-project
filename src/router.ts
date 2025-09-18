// import { ComingSoonScene } from './scenes/ComingSoon';

export class Router {
  private routes: Map<string, () => void> = new Map();
  private currentPath: string = '';

  constructor() {
    // Bind the popstate event to handle browser back/forward buttons
    window.addEventListener('popstate', this.handlePopState.bind(this));
  }

  addRoute(path: string, handler: () => void): void {
    this.routes.set(path, handler);
  }

  navigate(path: string): void {
    if (this.currentPath === path) return;
    
    this.currentPath = path;
    window.history.pushState({ path }, '', path);
    this.handleRoute(path);
  }

  init(): void {
    // Handle initial route
    const initialPath = window.location.pathname || '/';
    this.currentPath = initialPath;
    this.handleRoute(initialPath);
  }

  private handlePopState(event: PopStateEvent): void {
    const path = event.state?.path || window.location.pathname || '/';
    this.currentPath = path;
    this.handleRoute(path);
  }

  private handleRoute(path: string): void {
    const handler = this.routes.get(path);
    if (handler) {
      handler();
    } else {
      // Default to home if route not found
      const homeHandler = this.routes.get('/');
      if (homeHandler) {
        homeHandler();
      }
    }
  }

  getCurrentPath(): string {
    return this.currentPath;
  }
}