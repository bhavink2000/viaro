// Scene Manager for VIARO® Immersive
import * as THREE from 'three';
import { COLORS } from '../config.js';
import { CameraManager } from './Camera.js';
import { LightsManager } from './Lights.js';

export class SceneManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.container = document.body;

    // 1. Core Scene Setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(COLORS.bg);
    
    // Exponential Fog (Outdoor default: density 0.006, dark blue-black)
    this.outdoorFogColor = new THREE.Color(0x06060c);
    this.scene.fog = new THREE.FogExp2(this.outdoorFogColor, 0.006);

    // 2. Camera Manager
    this.cameraManager = new CameraManager(this.scene);

    // 3. WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;

    // 4. Lights Manager
    this.lightsManager = new LightsManager(this.scene);

    // 5. Tracked Properties
    this.scrollProgress = 0;
    this.mouse = { x: 0, y: 0 };
    this.targetMouse = { x: 0, y: 0 };

    this.setupEvents();
  }

  setupEvents() {
    // Window resize
    window.addEventListener('resize', () => {
      this.cameraManager.resize();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    // Mouse Move for parallax
    window.addEventListener('mousemove', (e) => {
      // Normalize to -1.0 to 1.0
      this.targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Touch support for mobile parallax
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.targetMouse.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
        this.targetMouse.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    });
  }

  /**
   * Update scroll position mapping (0.0 to 1.0)
   */
  updateScroll(progress) {
    this.scrollProgress = progress;
    this.cameraManager.updateProgress(progress);
    this.lightsManager.update(progress);

    // Update fog density based on outdoor vs indoor
    // Indoors: Men's Interior, Women's Interior, Office Interior
    const isIndoors = 
      (progress >= 0.24 && progress <= 0.46) || 
      (progress >= 0.54 && progress <= 0.76) || 
      (progress >= 0.93);

    const targetFogDensity = isIndoors ? 0.0 : 0.006;
    
    // Smooth transition for fog
    if (this.scene.fog) {
      this.scene.fog.density = THREE.MathUtils.lerp(
        this.scene.fog.density,
        targetFogDensity,
        0.1
      );
    }
  }

  /**
   * Frame tick execution
   */
  render(elapsedTime) {
    // Smooth mouse coordinates tracking
    this.mouse.x = THREE.MathUtils.lerp(this.mouse.x, this.targetMouse.x, 0.05);
    this.mouse.y = THREE.MathUtils.lerp(this.mouse.y, this.targetMouse.y, 0.05);

    // Update Camera
    this.cameraManager.update(this.mouse.x, this.mouse.y);

    // Render pass
    this.renderer.render(this.scene, this.cameraManager.instance);
  }
}
