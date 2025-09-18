export class LoadingScreen {
  private container!: HTMLDivElement; // Use definite assignment assertion
  private progressBar!: HTMLDivElement; // Use definite assignment assertion
  private progressText!: HTMLDivElement; // Use definite assignment assertion
  private isVisible: boolean = false;

  constructor() {
    this.createLoadingScreen();
  }

  private createLoadingScreen(): void {
    // Create main container
    this.container = document.createElement('div');
    this.container.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease, visibility 0.3s ease;
      color: white;
      font-family: Arial, sans-serif;
    `;

    // Create progress bar container
    const progressContainer = document.createElement('div');
    progressContainer.style.cssText = `
      width: 300px;
      height: 4px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 2px;
      overflow: hidden;
      margin-bottom: 20px;
    `;

    // Create progress bar
    this.progressBar = document.createElement('div');
    this.progressBar.style.cssText = `
      width: 0%;
      height: 100%;
      background: linear-gradient(90deg, #4f46e5, #7c3aed);
      border-radius: 2px;
      transition: width 0.3s ease;
    `;

    // Create progress text
    this.progressText = document.createElement('div');
    this.progressText.style.cssText = `
      font-size: 14px;
      color: rgba(255, 255, 255, 0.8);
      text-align: center;
    `;
    this.progressText.textContent = 'Loading...';

    // Create title
    const title = document.createElement('div');
    title.style.cssText = `
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 30px;
      color: white;
    `;
    title.textContent = 'Loading Experience';

    // Assemble components
    progressContainer.appendChild(this.progressBar);
    this.container.appendChild(title);
    this.container.appendChild(progressContainer);
    this.container.appendChild(this.progressText);

    // Add to document
    document.body.appendChild(this.container);
  }

  show(): void {
    if (this.isVisible) return;
    
    this.isVisible = true;
    this.container.style.visibility = 'visible';
    this.container.style.opacity = '1';
    this.updateProgress(0, 'Initializing...');
  }

  hide(): void {
    if (!this.isVisible) return;
    
    this.isVisible = false;
    this.container.style.opacity = '0';
    
    setTimeout(() => {
      this.container.style.visibility = 'hidden';
    }, 300);
  }

  updateProgress(percentage: number, message: string = ''): void {
    const clampedPercentage = Math.max(0, Math.min(100, percentage));
    this.progressBar.style.width = `${clampedPercentage}%`;
    
    if (message) {
      this.progressText.textContent = message;
    }
  }

  isShowing(): boolean {
    return this.isVisible;
  }

  destroy(): void {
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
  }
}