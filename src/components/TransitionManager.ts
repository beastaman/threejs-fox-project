import { VideoManager } from './VideoManager';

export class TransitionManager {
  private videoManager: VideoManager;
  private isTransitioning: boolean = false;

  constructor(videoManager: VideoManager) {
    this.videoManager = videoManager;
  }

  async playReverseToHomeTransition(currentPage: string): Promise<void> {
    if (this.isTransitioning) {
      console.log('Transition already in progress, ignoring');
      return;
    }

    this.isTransitioning = true;
    console.log(`Starting reverse transition from ${currentPage} to home`);

    try {
      // Step 1: Get the reverse video path
      const reverseVideoSrc = this.getReverseVideoPath(currentPage);
      if (!reverseVideoSrc) {
        throw new Error(`No reverse video found for page: ${currentPage}`);
      }

      // Step 2: Load and play reverse video
      console.log('Loading reverse video...');
      const reverseVideo = await this.videoManager.loadVideo(reverseVideoSrc, false);
      await this.videoManager.switchToVideo(reverseVideo, false); // No mouse tracking for reverse video

      // Step 3: Wait for reverse video to complete
      console.log('Waiting for reverse video to complete...');
      await this.videoManager.waitForVideoEnd(reverseVideo);

      // Step 4: Brief pause for smooth transition
      await this.delay(200);

      // Step 5: Load and play homepage with mouse tracking enabled
      console.log('Loading homepage video...');
      const homeVideo = await this.videoManager.loadVideo('/videos/homepage.mp4', false);
      
      // Configure homepage video
      this.configureHomepageVideo(homeVideo);
      
      // Enable mouse tracking for homepage
      await this.videoManager.switchToVideo(homeVideo, true);

      console.log('Reverse transition completed successfully');

    } catch (error) {
      console.error('Error in reverse transition:', error);
      // Fallback: direct transition to home
      await this.directTransitionToHome();
    }

    this.isTransitioning = false;
  }

  async directTransitionToVideo(videoSrc: string, page: string): Promise<void> {
    if (this.isTransitioning) {
      console.log('Transition already in progress, ignoring');
      return;
    }

    this.isTransitioning = true;
    console.log(`Starting direct transition to: ${videoSrc}`);

    try {
      const video = await this.videoManager.loadVideo(videoSrc, false);
      
      // Configure video based on type
      if (videoSrc.includes('homepage')) {
        this.configureHomepageVideo(video);
        // Enable mouse tracking for homepage
        await this.videoManager.switchToVideo(video, true);
      } else {
        this.configurePageVideo(video);
        // Disable mouse tracking for other pages
        await this.videoManager.switchToVideo(video, false);
      }

      console.log(`Direct transition to ${page} completed`);

    } catch (error) {
      console.error('Error in direct transition:', error);
    }

    this.isTransitioning = false;
  }

  private async directTransitionToHome(): Promise<void> {
    console.log('Performing fallback transition to home');
    await this.directTransitionToVideo('/videos/homepage.mp4', 'home');
  }

  private getReverseVideoPath(page: string): string | null {
    const reverseVideos: { [key: string]: string } = {
      'about': '/videos/about-reverse.mp4',
      'services': '/videos/services-reverse.mp4',
      'contact': '/videos/contact-reverse.mp4'
    };
    
    return reverseVideos[page] || null;
  }

  private configureHomepageVideo(video: HTMLVideoElement): void {
    video.addEventListener('ended', () => {
      // Pause at the last frame to prevent black screen
      video.currentTime = Math.max(0, video.duration - 0.1);
      video.pause();
      console.log('Homepage video ended, paused at last frame');
    });
  }

  private configurePageVideo(video: HTMLVideoElement): void {
    video.addEventListener('ended', () => {
      // Pause at the last frame to keep it visible
      video.currentTime = Math.max(0, video.duration - 0.1);
      video.pause();
      console.log('Page video ended, staying at last frame');
    });
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  isCurrentlyTransitioning(): boolean {
    return this.isTransitioning;
  }
}