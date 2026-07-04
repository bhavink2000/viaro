// VIARO® Immersive Entry Point
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Engine
import { SceneManager } from './world/Scene.js';
import { DroneTransitionManager } from './scenes/DroneTransition.js';

// Pedestrian characters
import { PedestrianSystem } from './characters/PedestrianSystem.js';

// Scene classes mapping
import { TimesSquareScene } from './scenes/TimesSquare.js';
import { MensStoreScene } from './scenes/MensStore.js';
import { WomensStoreScene } from './scenes/WomensStore.js';
import { CatalogScene } from './scenes/Catalog.js';
import { OfficeExteriorScene } from './scenes/OfficeExterior.js';
import { OfficeInteriorScene } from './scenes/OfficeInterior.js';

// UI Controllers
import { CartManager } from './ui/Cart.js';
import { OverlaysManager } from './ui/Overlays.js';
import { ContactManager } from './ui/Contact.js';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

class App {
  constructor() {
    this.canvas = document.querySelector('canvas.webgl');
    this.loaderScreen = document.getElementById('loader-screen');
    this.loaderBar = document.getElementById('loader-bar');
    this.loaderPercentage = document.getElementById('loader-percentage');

    this.initApp();
  }

  async initApp() {
    // 1. Loading animation progression (Simulated assets compilation)
    await this.simulateLoading();

    // 2. Initialize Three.js Engine
    this.sceneManager = new SceneManager(this.canvas);

    // 3. Initialize Pedestrians System (global, visible in Times Square coordinates)
    this.pedestrians = new PedestrianSystem(this.sceneManager.scene, 20);

    // Dictionary of scene classes for transition manager
    const sceneClasses = {
      timesSquare: TimesSquareScene,
      mensStore: MensStoreScene,
      womensStore: WomensStoreScene,
      catalog: CatalogScene,
      officeExterior: OfficeExteriorScene,
      officeInterior: OfficeInteriorScene
    };

    // 4. Initialize Drone Transition Manager
    this.transitionManager = new DroneTransitionManager(
      this.sceneManager.scene,
      sceneClasses
    );

    // 5. Initialize UI layers
    this.cartManager = new CartManager();
    this.overlaysManager = new OverlaysManager(this.cartManager);
    this.contactManager = new ContactManager();

    // 6. Bind GSAP ScrollTrigger timeline
    this.setupScrollTrigger();

    // 7. Fire up requestAnimationFrame loop
    this.clock = new THREE.Clock();
    this.tick();

    // Hide loader
    this.fadeLoaderOut();
  }

  /**
   * Simulates visual progress indicator
   */
  simulateLoading() {
    return new Promise(resolve => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 4;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          this.loaderBar.style.width = '100%';
          this.loaderPercentage.textContent = 'L o a d i n g   1 0 0 %';
          setTimeout(resolve, 300);
        } else {
          this.loaderBar.style.width = `${progress}%`;
          this.loaderPercentage.textContent = `L o a d i n g   ${progress} %`;
        }
      }, 35);
    });
  }

  fadeLoaderOut() {
    this.loaderScreen.style.opacity = '0';
    setTimeout(() => {
      this.loaderScreen.style.display = 'none';
    }, 1000);
  }

  /**
   * Hooks window scrolling scroll offset into Three.js camera parameters via GSAP scrub
   */
  setupScrollTrigger() {
    this.scrollState = { progress: 0 };
    
    // Create scroll timeline matching 1650vh container height
    this.timeline = gsap.to(this.scrollState, {
      progress: 1,
      scrollTrigger: {
        trigger: '.scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.4, // smooth damping delay
        onUpdate: (self) => {
          this.sceneManager.updateScroll(this.scrollState.progress);
        }
      }
    });

    // Make sure initial state is evaluated
    this.sceneManager.updateScroll(0);
  }

  /**
   * Main loop tick
   */
  tick() {
    const elapsedTime = this.clock.getElapsedTime();

    // Update pedestrians cycle
    if (this.pedestrians) {
      this.pedestrians.update(elapsedTime);
      // Only draw pedestrians while in Times Square or transitions near it
      this.pedestrians.setVisibility(this.scrollState.progress < 0.4);
    }

    // Update transition scenes load/unload and internal updates
    if (this.transitionManager) {
      this.transitionManager.update(this.scrollState.progress, elapsedTime);
    }

    // Update floating HTML layouts
    if (this.overlaysManager) {
      this.overlaysManager.update(
        this.scrollState.progress,
        this.sceneManager.cameraManager.instance
      );
    }

    // Core renderer pass
    if (this.sceneManager) {
      this.sceneManager.render(elapsedTime);
    }

    window.requestAnimationFrame(() => this.tick());
  }
}

// Instantiate App
window.addEventListener('DOMContentLoaded', () => {
  new App();
});
