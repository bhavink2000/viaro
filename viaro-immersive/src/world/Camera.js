// Camera Manager for VIARO® Immersive
import * as THREE from 'three';
import { WAYPOINTS } from '../config.js';
import { lerp } from '../utils/math.js';

export class CameraManager {
  constructor(scene) {
    this.scene = scene;
    
    // Perspective Camera Initialization
    this.instance = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    
    // Initial Camera vectors
    this.instance.position.set(0, 1.8, 45);
    this.currentLookAt = new THREE.Vector3(0, 1.8, -10);
    this.instance.lookAt(this.currentLookAt);

    // Targets to interpolate towards
    this.targetPos = new THREE.Vector3(0, 1.8, 45);
    this.targetLook = new THREE.Vector3(0, 1.8, -10);
    
    // Smoothness damping coefficient
    this.lerpSpeed = 0.06;
  }

  resize() {
    this.instance.aspect = window.innerWidth / window.innerHeight;
    this.instance.updateProjectionMatrix();
  }

  /**
   * Update target vectors based on current scroll progress (0.0 to 1.0)
   */
  updateProgress(progress) {
    // Clamp progress
    const p = Math.min(Math.max(progress, 0), 1);
    
    // Find active bounding waypoints
    let waypointA = WAYPOINTS[0];
    let waypointB = WAYPOINTS[WAYPOINTS.length - 1];

    for (let i = 0; i < WAYPOINTS.length - 1; i++) {
      if (p >= WAYPOINTS[i].progress && p <= WAYPOINTS[i+1].progress) {
        waypointA = WAYPOINTS[i];
        waypointB = WAYPOINTS[i+1];
        break;
      }
    }

    // Local interpolation factor
    let localT = 0;
    const diff = waypointB.progress - waypointA.progress;
    if (diff > 0) {
      localT = (p - waypointA.progress) / diff;
    }

    // Interpolate camera positions
    this.targetPos.x = lerp(waypointA.pos[0], waypointB.pos[0], localT);
    this.targetPos.y = lerp(waypointA.pos[1], waypointB.pos[1], localT);
    this.targetPos.z = lerp(waypointA.pos[2], waypointB.pos[2], localT);

    // Interpolate lookAt positions
    this.targetLook.x = lerp(waypointA.look[0], waypointB.look[0], localT);
    this.targetLook.y = lerp(waypointA.look[1], waypointB.look[1], localT);
    this.targetLook.z = lerp(waypointA.look[2], waypointB.look[2], localT);
  }

  /**
   * Called each frame in the render loop to smoothly update actual camera matrices
   */
  update(mouseX = 0, mouseY = 0) {
    // Parallax displacement based on mouse coordinate (-1.0 to 1.0)
    const parallaxX = mouseX * 0.4;
    const parallaxY = mouseY * 0.2;
    
    // Apply linear interpolation on position
    this.instance.position.x = lerp(this.instance.position.x, this.targetPos.x + parallaxX, this.lerpSpeed);
    this.instance.position.y = lerp(this.instance.position.y, this.targetPos.y + parallaxY, this.lerpSpeed);
    this.instance.position.z = lerp(this.instance.position.z, this.targetPos.z, this.lerpSpeed);

    // Apply linear interpolation on lookAt vector
    this.currentLookAt.x = lerp(this.currentLookAt.x, this.targetLook.x, this.lerpSpeed);
    this.currentLookAt.y = lerp(this.currentLookAt.y, this.targetLook.y, this.lerpSpeed);
    this.currentLookAt.z = lerp(this.currentLookAt.z, this.targetLook.z, this.lerpSpeed);

    this.instance.lookAt(this.currentLookAt);
  }
}
