// Drone Transition / Scene Manager for VIARO® Immersive
import * as THREE from 'three';

export class DroneTransitionManager {
  constructor(sceneInstance, sceneClasses) {
    this.scene = sceneInstance; // Reference to core THREE.Scene
    this.sceneClasses = sceneClasses; // Dictionary of scene classes
    
    this.activeScenes = {};
    
    // Define active ranges per scene
    this.ranges = {
      timesSquare: { min: 0.0, max: 0.32 },
      mensStore: { min: 0.20, max: 0.52 },
      womensStore: { min: 0.48, max: 0.80 },
      catalog: { min: 0.72, max: 0.90 },
      officeExterior: { min: 0.82, max: 0.96 },
      officeInterior: { min: 0.91, max: 1.0 }
    };
  }

  /**
   * Evaluates active scenes based on scroll progress and loads/unloads them dynamically
   */
  update(progress, elapsedTime) {
    for (const [key, range] of Object.entries(this.ranges)) {
      const shouldBeActive = progress >= range.min && progress <= range.max;
      const isCurrentlyActive = !!this.activeScenes[key];

      if (shouldBeActive && !isCurrentlyActive) {
        // Load Scene
        const SceneClass = this.sceneClasses[key];
        if (SceneClass) {
          const instance = new SceneClass(this.scene);
          this.activeScenes[key] = instance;
          console.log(`[SceneManager] Loaded: ${key}`);
        }
      } else if (!shouldBeActive && isCurrentlyActive) {
        // Unload Scene
        const instance = this.activeScenes[key];
        if (instance) {
          // Traverse and dispose materials/geometries to clear GPU memory
          instance.container.traverse(obj => {
            if (obj.isMesh) {
              if (obj.geometry) obj.geometry.dispose();
              if (obj.material) {
                if (Array.isArray(obj.material)) {
                  obj.material.forEach(m => m.dispose());
                } else {
                  obj.material.dispose();
                }
              }
            }
          });
          this.scene.remove(instance.container);
          delete this.activeScenes[key];
          console.log(`[SceneManager] Unloaded: ${key}`);
        }
      }

      // Update loaded scene instances
      if (shouldBeActive && this.activeScenes[key] && typeof this.activeScenes[key].update === 'function') {
        this.activeScenes[key].update(elapsedTime);
      }
    }
  }
}
