// Lights Manager for VIARO® Immersive
import * as THREE from 'three';
import { COLORS } from '../config.js';

export class LightsManager {
  constructor(scene) {
    this.scene = scene;
    this.container = new THREE.Group();
    this.scene.add(this.container);

    this.initLights();
  }

  initLights() {
    // 1. Base Ambient Light
    this.ambientLight = new THREE.AmbientLight(COLORS.text, 0.08);
    this.container.add(this.ambientLight);

    // 2. Global Directional Shadow Light (simulates moon/sky light)
    this.dirLight = new THREE.DirectionalLight(0xddeeff, 0.4);
    this.dirLight.position.set(10, 40, 20);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.width = 1024;
    this.dirLight.shadow.mapSize.height = 1024;
    this.dirLight.shadow.camera.near = 0.5;
    this.dirLight.shadow.camera.far = 120;
    
    const d = 40;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -0.0005;
    this.container.add(this.dirLight);

    // 3. Times Square Billboard Bleed / Street Lights (Colorful point lights)
    this.tsLights = [];
    const tsLightConfigs = [
      { color: COLORS.accent, pos: [-10, 8, 15], intensity: 1.5, dist: 35 },  // Red Left Screen bleed
      { color: 0x3366ff, pos: [12, 10, 20], intensity: 1.2, dist: 35 },    // Blue Right Screen bleed
      { color: COLORS.amber, pos: [-5, 4, 30], intensity: 1.0, dist: 25 },    // Street Lamp Left
      { color: COLORS.amber, pos: [5, 4, 30], intensity: 1.0, dist: 25 },     // Street Lamp Right
      { color: 0xff44ff, pos: [8, 12, -2], intensity: 1.4, dist: 30 }       // Emissive bleed storefront
    ];

    tsLightConfigs.forEach(cfg => {
      const pl = new THREE.PointLight(cfg.color, cfg.intensity, cfg.dist);
      pl.position.set(...cfg.pos);
      this.container.add(pl);
      this.tsLights.push(pl);
    });

    // 4. Store Interiors Spotlights
    // Men's Store Spots (Center table + Mannequins)
    this.menSpots = [];
    const menSpotConfigs = [
      { color: COLORS.warmLight, pos: [-2, 3.2, -26], intensity: 2.0, dist: 8 },  // Center Table Spot
      { color: COLORS.warmLight, pos: [-3, 3.2, -22], intensity: 1.8, dist: 8 },  // Mannequins Spot
      { color: COLORS.accent, pos: [-2, 0.5, -34], intensity: 1.5, dist: 10 }    // Back wall red accent
    ];
    menSpotConfigs.forEach(cfg => {
      const pl = new THREE.PointLight(cfg.color, cfg.intensity, cfg.dist);
      pl.position.set(...cfg.pos);
      pl.castShadow = true;
      pl.shadow.bias = -0.001;
      this.container.add(pl);
      this.menSpots.push(pl);
    });

    // Women's Store Spots
    this.womenSpots = [];
    const womenSpotConfigs = [
      { color: COLORS.warmLight, pos: [12, 3.2, -24], intensity: 2.0, dist: 8 }, // Center Table Spot
      { color: COLORS.warmLight, pos: [10, 3.2, -22], intensity: 1.8, dist: 8 }, // Mannequins Spot
      { color: COLORS.warmLight, pos: [14, 3.2, -26], intensity: 1.5, dist: 8 }, // Cabinet Spot
      { color: COLORS.accent, pos: [12, 0.5, -34], intensity: 1.5, dist: 10 }    // Back Wall Red Spot
    ];
    womenSpotConfigs.forEach(cfg => {
      const pl = new THREE.PointLight(cfg.color, cfg.intensity, cfg.dist);
      pl.position.set(...cfg.pos);
      pl.castShadow = true;
      this.container.add(pl);
      this.womenSpots.push(pl);
    });

    // 5. Office Lobby Lights
    this.officeLights = [];
    const officeConfigs = [
      { color: 0xffffff, pos: [40, 3.5, -28], intensity: 1.8, dist: 12 }, // Reception Desk pendant
      { color: 0xffffff, pos: [36, 3.5, -28], intensity: 1.2, dist: 10 }, // Left gallery spots
      { color: 0xffffff, pos: [44, 3.5, -28], intensity: 1.2, dist: 10 }, // Right glass meeting spots
      { color: COLORS.accent, pos: [40, 2.5, -36], intensity: 1.5, dist: 12 } // Logo branding glow
    ];
    officeConfigs.forEach(cfg => {
      const pl = new THREE.PointLight(cfg.color, cfg.intensity, cfg.dist);
      pl.position.set(...cfg.pos);
      this.container.add(pl);
      this.officeLights.push(pl);
    });
  }

  /**
   * Smoothly scale light intensities based on current scroll progress
   */
  update(progress) {
    // 1. Times Square Lights fade out beyond progress 0.25
    const tsAlpha = progress < 0.25 ? 1.0 : Math.max(0, 1 - (progress - 0.25) * 10);
    this.tsLights.forEach(pl => {
      pl.intensity = pl.userData.baseIntensity === undefined 
        ? (pl.userData.baseIntensity = pl.intensity) * tsAlpha 
        : pl.userData.baseIntensity * tsAlpha;
    });

    // 2. Men's Store Lights active only between 0.20 and 0.50
    let menAlpha = 0;
    if (progress >= 0.20 && progress < 0.45) {
      menAlpha = Math.min(1, (progress - 0.20) * 20); // Fade in
    } else if (progress >= 0.45 && progress < 0.50) {
      menAlpha = Math.max(0, 1 - (progress - 0.45) * 20); // Fade out
    }
    this.menSpots.forEach(pl => {
      pl.intensity = pl.userData.baseIntensity === undefined
        ? (pl.userData.baseIntensity = pl.intensity) * menAlpha
        : pl.userData.baseIntensity * menAlpha;
    });

    // 3. Women's Store Lights active between 0.50 and 0.78
    let womenAlpha = 0;
    if (progress >= 0.50 && progress < 0.73) {
      womenAlpha = Math.min(1, (progress - 0.50) * 20);
    } else if (progress >= 0.73 && progress < 0.78) {
      womenAlpha = Math.max(0, 1 - (progress - 0.73) * 20);
    }
    this.womenSpots.forEach(pl => {
      pl.intensity = pl.userData.baseIntensity === undefined
        ? (pl.userData.baseIntensity = pl.intensity) * womenAlpha
        : pl.userData.baseIntensity * womenAlpha;
    });

    // 4. Office Lights active between 0.85 and 1.0
    let officeAlpha = 0;
    if (progress >= 0.85) {
      officeAlpha = Math.min(1, (progress - 0.85) * 15);
    }
    this.officeLights.forEach(pl => {
      pl.intensity = pl.userData.baseIntensity === undefined
        ? (pl.userData.baseIntensity = pl.intensity) * officeAlpha
        : pl.userData.baseIntensity * officeAlpha;
    });

    // Adjust Ambient and Directional depending on indoors vs outdoors
    // Outdoors: Progress 0-0.25 (TS), 0.45-0.55 (transition), 0.75-0.92 (Office exterior)
    const isIndoors = (progress >= 0.24 && progress <= 0.46) || (progress >= 0.54 && progress <= 0.76) || (progress >= 0.93);
    const targetAmbient = isIndoors ? 0.12 : 0.08;
    const targetDir = isIndoors ? 0.05 : 0.4;
    
    this.ambientLight.intensity = THREE.MathUtils.lerp(this.ambientLight.intensity, targetAmbient, 0.1);
    this.dirLight.intensity = THREE.MathUtils.lerp(this.dirLight.intensity, targetDir, 0.1);
  }
}
