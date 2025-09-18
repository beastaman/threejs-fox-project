import './styles.css';
import { VideoManager } from './components/VideoManager';
import { TransitionManager } from './components/TransitionManager';
import { OverlayManager } from './components/OverlayManager';

class VideoScene {
  private videoContainer!: HTMLDivElement;
  private videoManager!: VideoManager;
  private transitionManager!: TransitionManager;
  private overlayManager!: OverlayManager;
  private currentPage: string = 'home';

  constructor() {
    console.log('VideoScene constructor started');
    
    this.setupVideoContainer();
    this.initializeManagers();
    this.startApplication();

    window.addEventListener('unload', () => this.cleanup());
    window.addEventListener('resize', this.onWindowResize.bind(this));
  }

  private setupVideoContainer(): void {
    this.videoContainer = document.createElement('div');
    this.videoContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: #000;
      z-index: 1;
      overflow: hidden;
    `;
    document.body.appendChild(this.videoContainer);
    console.log('Video container created');
  }

  private initializeManagers(): void {
    this.videoManager = new VideoManager(this.videoContainer);
    this.transitionManager = new TransitionManager(this.videoManager);
    this.overlayManager = new OverlayManager(
      this.videoContainer,
      this.handleOverlayClick.bind(this)
    );
    console.log('All managers initialized');
  }

  private async startApplication(): Promise<void> {
    console.log('Starting application with homepage');
    await this.showHome();
  }

  private handleOverlayClick(action: string): void {
    if (this.transitionManager.isCurrentlyTransitioning()) {
      console.log('Transition in progress, ignoring click');
      return;
    }

    console.log(`Handling overlay click: ${action}`);

    switch (action) {
      case 'about':
        this.showAbout();
        break;
      case 'services':
        this.showServices();
        break;
      case 'contact':
        this.showContact();
        break;
      case 'home':
        this.showHome();
        break;
      case 'home-reverse':
        this.returnToHomeWithReverse();
        break;
      default:
        console.warn(`Unknown action: ${action}`);
    }
  }

  private async returnToHomeWithReverse(): Promise<void> {
    console.log('Starting reverse transition to home');
    this.overlayManager.hideAllOverlays();
    
    await this.transitionManager.playReverseToHomeTransition(this.currentPage);
    
    this.currentPage = 'home';
    // Show homepage overlays after transition completes
    this.overlayManager.showOverlays('home', 3000);
  }

  private async showHome(): Promise<void> {
    console.log('Showing home page');
    this.overlayManager.hideAllOverlays();
    
    await this.transitionManager.directTransitionToVideo('/videos/homepage.mp4', 'home');
    
    this.currentPage = 'home';
    this.overlayManager.showOverlays('home', 3000);
  }

  private async showAbout(): Promise<void> {
    console.log('Showing about page');
    this.overlayManager.hideAllOverlays();
    
    await this.transitionManager.directTransitionToVideo('/videos/aboutpage.mp4', 'about');
    
    this.currentPage = 'about';
    
    // Show fox overlay when video ends
    const currentVideo = this.videoManager.getCurrentVideo();
    if (currentVideo) {
      currentVideo.addEventListener('ended', () => {
        console.log('About video ended, showing fox overlay');
        this.overlayManager.showOverlays('about', 500);
      });
    }
  }

  private async showServices(): Promise<void> {
    console.log('Showing services page');
    this.overlayManager.hideAllOverlays();
    
    await this.transitionManager.directTransitionToVideo('/videos/servicespage.mp4', 'services');
    
    this.currentPage = 'services';
    
    const currentVideo = this.videoManager.getCurrentVideo();
    if (currentVideo) {
      currentVideo.addEventListener('ended', () => {
        console.log('Services video ended, showing fox overlay');
        this.overlayManager.showOverlays('services', 500);
      });
    }
  }

  private async showContact(): Promise<void> {
    console.log('Showing contact page');
    this.overlayManager.hideAllOverlays();
    
    await this.transitionManager.directTransitionToVideo('/videos/contactpage.mp4', 'contact');
    
    this.currentPage = 'contact';
    
    const currentVideo = this.videoManager.getCurrentVideo();
    if (currentVideo) {
      currentVideo.addEventListener('ended', () => {
        console.log('Contact video ended, showing fox overlay');
        this.overlayManager.showOverlays('contact', 500);
      });
    }
  }

  private onWindowResize(): void {
    if (this.currentPage) {
      this.overlayManager.hideAllOverlays();
      setTimeout(() => {
        this.overlayManager.showOverlays(this.currentPage);
      }, 100);
    }
  }

  private cleanup(): void {
    this.overlayManager.hideAllOverlays();
    this.videoManager.cleanup();
  }
}

// Initialize the application
function initializeApp() {
  console.log('Initializing VideoScene application');
  new VideoScene();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}