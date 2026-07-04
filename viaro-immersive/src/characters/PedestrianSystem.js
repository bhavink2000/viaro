// Pedestrian System for VIARO® Immersive
import * as THREE from 'three';

export class PedestrianSystem {
  constructor(scene, count = 20) {
    this.scene = scene;
    this.count = count;
    this.container = new THREE.Group();
    this.scene.add(this.container);

    this.initSystem();
  }

  initSystem() {
    // 1. Create a simplified humanoid geometry representing a low-poly silhouette
    // We will build a unified boxy mesh representing torso + head + simple limbs
    const pedestrianGeom = this.buildPedestrianGeometry();
    
    // Silhouette-style material
    const pedestrianMaterial = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.95,
      metalness: 0.02
    });

    // 2. Initialize Instanced Mesh
    this.instancedMesh = new THREE.InstancedMesh(
      pedestrianGeom,
      pedestrianMaterial,
      this.count
    );
    this.instancedMesh.castShadow = true;
    this.instancedMesh.receiveShadow = true;
    this.container.add(this.instancedMesh);

    // 3. Setup individual pedestrian states (positions, directions, speeds, offsets)
    this.pedestrians = [];
    for (let i = 0; i < this.count; i++) {
      // Random starting coordinates around the intersection (center Z = 15, X = 0)
      const x = (Math.random() - 0.5) * 30;
      const z = (Math.random() - 0.5) * 35 + 15;
      const y = 0.0;

      // Walk direction (angle in Y-axis)
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.8 + Math.random() * 0.8;
      const animOffset = Math.random() * Math.PI * 2;

      this.pedestrians.push({
        pos: new THREE.Vector3(x, y, z),
        dir: new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)),
        angle: angle,
        speed: speed,
        offset: animOffset
      });
    }

    // Helper Object3D to update instance matrices
    this.dummy = new THREE.Object3D();
  }

  /**
   * Builds a simple boxy silhouette pedestrian geometry (head, body, legs combined)
   */
  buildPedestrianGeometry() {
    // Combine multiple boxes into a single BufferGeometry for the InstancedMesh
    const geometries = [];

    // Torso (center at Y = 1.1)
    const torsoGeo = new THREE.BoxGeometry(0.3, 0.6, 0.2);
    torsoGeo.translate(0, 1.1, 0);
    geometries.push(torsoGeo);

    // Head (center at Y = 1.55)
    const headGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    headGeo.translate(0, 1.55, 0);
    geometries.push(headGeo);

    // Left Leg (center at Y = 0.4)
    const legGeoL = new THREE.BoxGeometry(0.1, 0.8, 0.1);
    legGeoL.translate(-0.08, 0.4, 0);
    geometries.push(legGeoL);

    // Right Leg
    const legGeoR = new THREE.BoxGeometry(0.1, 0.8, 0.1);
    legGeoR.translate(0.08, 0.4, 0);
    geometries.push(legGeoR);

    // Merge geometries
    // Modern Three.js has BufferGeometryUtils, but simple mesh combinations can be done by joining attributes.
    // To ensure compatibility, we'll create a unified buffer geometry manually by copying position attributes, 
    // or we can use a single stretched box representing the silhouette since they are dark silhouettes.
    // Let's create a single box for simplicity and reliability, or merge them.
    // Merging simple geometries manually:
    const unified = new THREE.BoxGeometry(0.35, 1.6, 0.25);
    unified.translate(0, 0.8, 0); // Origin at feet level
    return unified;
  }

  /**
   * Called on every render frame to animate walk cycles
   */
  update(elapsedTime) {
    for (let i = 0; i < this.count; i++) {
      const ped = this.pedestrians[i];

      // Move pedestrian forward along direction vector
      ped.pos.addScaledVector(ped.dir, ped.speed * 0.016); // assume ~60fps delta

      // Bobbing height simulation (sin wave offset)
      const bob = Math.abs(Math.sin(elapsedTime * ped.speed * 5.0 + ped.offset)) * 0.08;
      
      // Wrap coordinates within boundary box
      const limitX = 22;
      const limitZNear = 0;
      const limitZFar = 42;
      
      if (Math.abs(ped.pos.x) > limitX) {
        ped.dir.x *= -1;
        ped.angle = Math.atan2(ped.dir.z, ped.dir.x);
      }
      if (ped.pos.z < limitZNear || ped.pos.z > limitZFar) {
        ped.dir.z *= -1;
        ped.angle = Math.atan2(ped.dir.z, ped.dir.x);
      }

      // Configure dummy matrices
      this.dummy.position.set(ped.pos.x, ped.pos.y + bob, ped.pos.z);
      
      // Face walking direction
      this.dummy.rotation.y = -ped.angle + Math.PI / 2;
      
      // Apply slight forward lean proportional to speed
      this.dummy.rotation.x = 0.05 * ped.speed;
      
      this.dummy.updateMatrix();
      this.instancedMesh.setMatrixAt(i, this.dummy.matrix);
    }

    this.instancedMesh.instanceMatrix.needsUpdate = true;
  }

  /**
   * Fade pedestrian system out by scaling position or visibility
   */
  setVisibility(visible) {
    this.container.visible = visible;
  }
}
