interface VideoOverlay {
  element: HTMLDivElement;
  x: number;
  y: number;
  width: number;
  height: number;
  action: string;
}

export class OverlayManager {
  private container: HTMLDivElement;
  private overlays: Map<string, VideoOverlay[]> = new Map();
  private onOverlayClick: (action: string) => void;

  constructor(container: HTMLDivElement, onOverlayClick: (action: string) => void) {
    this.container = container;
    this.onOverlayClick = onOverlayClick;
    this.setupOverlays();
  }

  private setupOverlays(): void {
    // Homepage overlays - signboard areas
    this.overlays.set('home', [
      {
        element: this.createOverlay('about-overlay', 'About'),
        x: 25, y: 50, width: 18, height: 25, action: 'about'
      },
      {
        element: this.createOverlay('services-overlay', 'Services'),
        x: 42, y: 45, width: 16, height: 22, action: 'services'
      },
      {
        element: this.createOverlay('contact-overlay', 'Contact'),
        x: 65, y: 52, width: 18, height: 25, action: 'contact'
      }
    ]);

    // Page overlays - fox area for returning home (positioned at left side and higher)
    this.overlays.set('about', [
      {
        element: this.createOverlay('fox-overlay-about', 'Click fox to return home'),
        x: 15, // Left side
        y: 30, // Higher up
        width: 20, 
        height: 25, 
        action: 'home-reverse'
      }
    ]);

    this.overlays.set('services', [
      {
        element: this.createOverlay('fox-overlay-services', 'Click fox to return home'),
        x: 15, // Left side
        y: 30, // Higher up
        width: 20, 
        height: 25, 
        action: 'home-reverse'
      }
    ]);

    this.overlays.set('contact', [
      {
        element: this.createOverlay('fox-overlay-contact', 'Click fox to return home'),
        x: 15, // Left side
        y: 30, // Higher up
        width: 20, 
        height: 25, 
        action: 'home-reverse'
      }
    ]);

    console.log('Overlays setup complete');
  }

  private createOverlay(id: string, tooltip: string): HTMLDivElement {
    const overlay = document.createElement('div');
    overlay.id = id;
    overlay.title = tooltip;
    overlay.style.cssText = `
      position: absolute;
      background: transparent;
      border: none;
      cursor: pointer;
      opacity: 0;
      z-index: 10;
      transition: none;
    `;

    // Optional: Add a subtle visual indicator for debugging (remove in production)
    // overlay.style.border = '1px solid rgba(255, 0, 0, 0.3)';

    overlay.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const action = overlay.getAttribute('data-action') || '';
      console.log(`Overlay clicked: ${action} at position (${overlay.style.left}, ${overlay.style.top})`);
      this.onOverlayClick(action);
    };

    return overlay;
  }

  showOverlays(page: string, delay: number = 0): void {
    setTimeout(() => {
      const overlays = this.overlays.get(page);
      if (!overlays) return;

      this.hideAllOverlays(); // Remove any existing overlays first

      overlays.forEach((overlay) => {
        // Position the overlay
        overlay.element.style.left = `${overlay.x}%`;
        overlay.element.style.top = `${overlay.y}%`;
        overlay.element.style.width = `${overlay.width}%`;
        overlay.element.style.height = `${overlay.height}%`;
        overlay.element.setAttribute('data-action', overlay.action);
        
        // Add to container
        this.container.appendChild(overlay.element);
        
        // Make visible
        overlay.element.style.opacity = '1';
      });

      console.log(`Overlays shown for page: ${page} - Fox overlay positioned at left: 15%, top: 30%`);
    }, delay);
  }

  hideAllOverlays(): void {
    this.overlays.forEach(overlayList => {
      overlayList.forEach(overlay => {
        if (overlay.element.parentNode) {
          overlay.element.parentNode.removeChild(overlay.element);
        }
      });
    });
  }

  // Debug method to visualize overlay positions (optional)
  showOverlayBorders(): void {
    this.overlays.forEach(overlayList => {
      overlayList.forEach(overlay => {
        if (overlay.element.parentNode) {
          overlay.element.style.border = '2px solid rgba(255, 0, 0, 0.5)';
          overlay.element.style.backgroundColor = 'rgba(255, 255, 0, 0.2)';
        }
      });
    });
  }

  // Debug method to hide overlay borders
  hideOverlayBorders(): void {
    this.overlays.forEach(overlayList => {
      overlayList.forEach(overlay => {
        if (overlay.element.parentNode) {
          overlay.element.style.border = 'none';
          overlay.element.style.backgroundColor = 'transparent';
        }
      });
    });
  }
}