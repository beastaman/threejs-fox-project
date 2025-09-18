export class VideoManager {
  private container: HTMLDivElement;
  private currentVideo: HTMLVideoElement | null = null;
  private mouseTrackingEnabled: boolean = false;
  private isMouseTrackingActive: boolean = false;

  constructor(container: HTMLDivElement) {
    this.container = container;
    this.setupMouseTracking();
  }

  private setupMouseTracking(): void {
    this.container.addEventListener('mousemove', this.handleMouseMove.bind(this));
    this.container.addEventListener('mouseenter', () => {
      this.isMouseTrackingActive = true;
      console.log('Mouse tracking activated');
    });
    this.container.addEventListener('mouseleave', () => {
      this.isMouseTrackingActive = false;
      this.resetVideoPosition();
      console.log('Mouse tracking deactivated');
    });
  }

  private handleMouseMove(event: MouseEvent): void {
    if (!this.mouseTrackingEnabled || !this.isMouseTrackingActive || !this.currentVideo) {
      return;
    }

    const rect = this.container.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const containerWidth = rect.width;
    
    // Calculate mouse position as percentage (0 to 1)
    const mousePercentage = mouseX / containerWidth;
    
    // Convert to range (-1 to 1) for directional effects
    const direction = (mousePercentage - 0.5) * 2;
    
    this.applyZoomEffect(direction, mousePercentage);
  }

  private applyZoomEffect(direction: number, mousePercentage: number): void {
    if (!this.currentVideo) return;

    // Zoom settings
    const baseZoom = 1.0;
    const maxZoom = 1.3; // Maximum zoom level
    const zoomIntensity = Math.abs(direction) * (maxZoom - baseZoom);
    const currentZoom = baseZoom + zoomIntensity;

    // Calculate transform origin based on mouse position
    // 0% = left side, 50% = center, 100% = right side
    const originX = mousePercentage * 100;
    const originY = 50; // Keep vertical center

    // Apply zoom with dynamic transform origin
    this.currentVideo.style.transform = `scale(${currentZoom}) translateZ(0)`;
    this.currentVideo.style.transformOrigin = `${originX}% ${originY}%`;
    this.currentVideo.style.transition = 'transform 0.1s ease-out, transform-origin 0.1s ease-out';

    // Optional: Add slight translation for more dramatic effect
    const maxTranslate = 20; // pixels
    const translateX = direction * maxTranslate * Math.abs(direction);
    
    this.currentVideo.style.transform = `scale(${currentZoom}) translateX(${translateX}px) translateZ(0)`;

    console.log(`Zoom effect applied: direction=${direction.toFixed(2)}, zoom=${currentZoom.toFixed(2)}, originX=${originX.toFixed(1)}%`);
  }

  private resetVideoPosition(): void {
    if (!this.currentVideo) return;

    this.currentVideo.style.transform = 'scale(1) translateX(0px) translateZ(0)';
    this.currentVideo.style.transformOrigin = '50% 50%';
    this.currentVideo.style.transition = 'transform 0.3s ease-out, transform-origin 0.3s ease-out';
    console.log('Video position reset to center');
  }

  enableMouseTracking(): void {
    this.mouseTrackingEnabled = true;
    console.log('Mouse tracking enabled for zoom effect');
  }

  disableMouseTracking(): void {
    this.mouseTrackingEnabled = false;
    this.resetVideoPosition();
    console.log('Mouse tracking disabled');
  }

  async loadVideo(src: string, loop: boolean = false): Promise<HTMLVideoElement> {
    console.log(`Loading video: ${src}`);
    
    return new Promise((resolve, reject) => {
      const video = document.createElement('video');
      video.style.cssText = `
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 1;
        background: #000;
        transform-origin: 50% 50%;
        will-change: transform, transform-origin;
        transform: scale(1) translateX(0px) translateZ(0);
      `;
      
      video.src = src;
      video.loop = loop;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.controls = false;
      
      video.addEventListener('loadeddata', () => {
        console.log(`Video loaded successfully: ${src}`);
        resolve(video);
      });
      
      video.addEventListener('canplaythrough', () => {
        console.log(`Video can play through: ${src}`);
      });
      
      video.addEventListener('error', (e) => {
        console.error(`Error loading video: ${src}`, e);
        reject(e);
      });
      
      video.load();
    });
  }

  async playVideo(video: HTMLVideoElement): Promise<void> {
    await new Promise<void>((resolve) => {
      if (video.readyState >= 3) {
        resolve();
      } else {
        const onCanPlay = () => {
          video.removeEventListener('canplay', onCanPlay);
          resolve();
        };
        video.addEventListener('canplay', onCanPlay);
      }
    });

    try {
      await video.play();
      console.log('Video started playing successfully');
    } catch (playError) {
      console.error('Error playing video:', playError);
      video.play().catch(e => console.error('Force play failed:', e));
    }
  }

  async switchToVideo(newVideo: HTMLVideoElement, enableMouseTracking: boolean = false): Promise<void> {
    // Remove current video if exists
    if (this.currentVideo && this.currentVideo.parentNode) {
      this.currentVideo.pause();
      this.currentVideo.parentNode.removeChild(this.currentVideo);
      console.log('Previous video removed');
    }

    // Add new video to container
    this.container.appendChild(newVideo);
    this.currentVideo = newVideo;
    console.log('New video added to container');

    // Enable/disable mouse tracking based on video type
    if (enableMouseTracking) {
      this.enableMouseTracking();
    } else {
      this.disableMouseTracking();
    }

    // Play the video
    await this.playVideo(newVideo);
  }

  async waitForVideoEnd(video: HTMLVideoElement): Promise<void> {
    return new Promise<void>((resolve) => {
      const onEnded = () => {
        video.removeEventListener('ended', onEnded);
        console.log('Video playback ended');
        resolve();
      };
      video.addEventListener('ended', onEnded);
    });
  }

  getCurrentVideo(): HTMLVideoElement | null {
    return this.currentVideo;
  }

  cleanup(): void {
    this.disableMouseTracking();
    if (this.currentVideo) {
      this.currentVideo.pause();
      this.currentVideo.src = '';
    }
  }
}