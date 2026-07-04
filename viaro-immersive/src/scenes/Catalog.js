// Catalog Scene for VIARO® Immersive
import * as THREE from 'three';
import { COLORS } from '../config.js';

export class CatalogScene {
  constructor(scene) {
    this.scene = scene;
    this.container = new THREE.Group();
    this.scene.add(this.container);

    this.swatches = [];

    this.initScene();
  }

  initScene() {
    // Local coordinates:
    // Origin: X = 28, Y = 0, Z = -18.
    const lx = 28;
    const lz = -18;

    // Floor (Polished wood herringbone or concrete)
    const floorGeo = new THREE.PlaneGeometry(12, 10);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090909,
      roughness: 0.2,
      metalness: 0.8
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(lx, 0.005, lz);
    floor.receiveShadow = true;
    this.container.add(floor);

    // Backdrop Brand Statement Wall
    const wallGeo = new THREE.BoxGeometry(12, 5, 1);
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x0D0D0D,
      roughness: 0.95
    });
    const wall = new THREE.Mesh(wallGeo, wallMat);
    wall.position.set(lx, 2.5, lz - 4);
    wall.castShadow = true;
    wall.receiveShadow = true;
    this.container.add(wall);

    // Brand statement backlit lettering panel
    const canvasBrand = document.createElement('canvas');
    canvasBrand.width = 1024;
    canvasBrand.height = 256;
    const ctxB = canvasBrand.getContext('2d');
    ctxB.fillStyle = '#0D0D0D';
    ctxB.fillRect(0,0,1024,256);
    
    // Draw text: "MODERN. MINIMAL. MADE FOR THE NOW."
    ctxB.fillStyle = '#F5F5F5';
    ctxB.font = 'bold 44px sans-serif';
    ctxB.textAlign = 'center';
    ctxB.textBaseline = 'middle';
    ctxB.fillText('MODERN. MINIMAL. MADE FOR THE NOW.', 512, 128);
    
    // Red underline
    ctxB.fillStyle = '#FF2D2D';
    ctxB.fillRect(200, 175, 624, 6);

    const brandTex = new THREE.CanvasTexture(canvasBrand);
    const brandMat = new THREE.MeshStandardMaterial({
      map: brandTex,
      emissive: 0x333333,
      roughness: 0.6
    });

    const brandPlaneGeo = new THREE.PlaneGeometry(8, 2.0);
    const brandMesh = new THREE.Mesh(brandPlaneGeo, brandMat);
    brandMesh.position.set(lx, 2.5, lz - 3.49);
    this.container.add(brandMesh);

    // 3. Material Swatches (Right Side)
    // 3 blocks on pedestals
    const swatchData = [
      { name: "TACTILE FABRIC", color: 0x1a1a1a, roughness: 0.95, metalness: 0.05, pos: [lx + 3.5, 1.0, lz] },
      { name: "BRUSHED STEEL", color: 0xbbbbbb, roughness: 0.15, metalness: 0.92, pos: [lx + 3.5, 1.0, lz + 1.5] },
      { name: "CRIMSON VELVET", color: 0x800a0a, roughness: 0.9, metalness: 0.1, pos: [lx + 3.5, 1.0, lz - 1.5] }
    ];

    swatchData.forEach((sw, idx) => {
      // Pedestal
      const pedGeo = new THREE.BoxGeometry(0.5, 0.8, 0.5);
      const pedMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.9 });
      const ped = new THREE.Mesh(pedGeo, pedMat);
      ped.position.set(sw.pos[0], sw.pos[1] - 0.4, sw.pos[2]);
      ped.castShadow = true;
      this.container.add(ped);

      // Swatch Plane (slanted)
      const swatchGeo = new THREE.BoxGeometry(0.35, 0.05, 0.35);
      const swatchMat = new THREE.MeshStandardMaterial({
        color: sw.color,
        roughness: sw.roughness,
        metalness: sw.metalness
      });
      const swatch = new THREE.Mesh(swatchGeo, swatchMat);
      swatch.position.set(sw.pos[0], sw.pos[1] + 0.05, sw.pos[2]);
      swatch.rotation.x = Math.PI / 6;
      swatch.rotation.y = -Math.PI / 4;
      swatch.castShadow = true;
      this.container.add(swatch);
      this.swatches.push(swatch);
    });

    // 4. Large Catalog Screen (Left Side)
    const boardGeo = new THREE.BoxGeometry(0.2, 3.2, 5.0);
    const boardMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0d, roughness: 0.9 });
    const board = new THREE.Mesh(boardGeo, boardMat);
    board.position.set(lx - 4.5, 1.6, lz);
    board.castShadow = true;
    this.container.add(board);

    // Screen display (Canvas)
    const canvasScreen = document.createElement('canvas');
    canvasScreen.width = 512;
    canvasScreen.height = 320;
    const ctxS = canvasScreen.getContext('2d');
    ctxS.fillStyle = '#050505';
    ctxS.fillRect(0,0,512,320);
    ctxS.fillStyle = '#F5F5F5';
    ctxS.font = 'bold 32px sans-serif';
    ctxS.fillText('SS / 26 CATALOG', 50, 100);
    ctxS.fillStyle = '#FF2D2D';
    ctxS.font = '16px sans-serif';
    ctxS.fillText('CLICK ITEMS TO VIEW / PURCHASE', 50, 160);
    ctxS.fillStyle = 'rgba(245,245,245,0.4)';
    ctxS.fillText('VIARO IMPRESSIVE WORLD', 50, 240);

    const screenTex = new THREE.CanvasTexture(canvasScreen);
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    const screenPlaneGeo = new THREE.PlaneGeometry(4.8, 3.0);
    const screen = new THREE.Mesh(screenPlaneGeo, screenMat);
    screen.position.set(lx - 4.39, 1.6, lz);
    screen.rotation.y = Math.PI / 2;
    this.container.add(screen);
  }

  update(elapsedTime) {
    // Subtle rotation of swatches
    this.swatches.forEach((sw, idx) => {
      sw.rotation.y = -Math.PI / 4 + Math.sin(elapsedTime * 0.8 + idx) * 0.1;
    });
  }

  setVisibility(visible) {
    this.container.visible = visible;
  }
}
