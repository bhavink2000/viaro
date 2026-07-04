// Men's Store Interior for VIARO® Immersive
import * as THREE from 'three';
import { COLORS } from '../config.js';
import { createMannequin } from '../utils/loader.js';

export class MensStoreScene {
  constructor(scene) {
    this.scene = scene;
    this.container = new THREE.Group();
    // Offset local coordinates so it sits inside the Times Square facade
    this.container.position.set(0, 0, 0);
    this.scene.add(this.container);

    this.mannequins = [];
    this.hangers = [];
    
    this.initScene();
  }

  initScene() {
    // Local coordinates:
    // Store origin: X = -2, Y = 0, Z = -26.
    const lx = -2;
    const lz = -26;

    // 1. Store Shell (Floor, Walls, Ceiling)
    // Floor: polished dark concrete
    const floorGeo = new THREE.PlaneGeometry(8, 18);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.15,
      metalness: 0.7
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(lx, 0.005, lz);
    floor.receiveShadow = true;
    this.container.add(floor);

    // V-Mark Metal Inlay on floor
    const inlayGeo = new THREE.PlaneGeometry(1.5, 1.5);
    const canvasInlay = document.createElement('canvas');
    canvasInlay.width = 128;
    canvasInlay.height = 128;
    const ctxI = canvasInlay.getContext('2d');
    ctxI.fillStyle = '#111111';
    ctxI.fillRect(0,0,128,128);
    ctxI.strokeStyle = '#cccccc';
    ctxI.lineWidth = 10;
    ctxI.beginPath();
    ctxI.moveTo(24, 24);
    ctxI.lineTo(64, 104);
    ctxI.lineTo(104, 24);
    ctxI.stroke();
    const inlayTex = new THREE.CanvasTexture(canvasInlay);
    const inlayMat = new THREE.MeshStandardMaterial({
      map: inlayTex,
      roughness: 0.1,
      metalness: 0.9
    });
    const inlay = new THREE.Mesh(inlayGeo, inlayMat);
    inlay.rotation.x = -Math.PI / 2;
    inlay.position.set(lx, 0.006, lz);
    this.container.add(inlay);

    // Walls (Left, Right, Back)
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x0A0A0A,
      roughness: 0.95
    });

    const leftWallGeo = new THREE.PlaneGeometry(18, 3.5);
    const leftWall = new THREE.Mesh(leftWallGeo, wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(lx - 4, 1.75, lz);
    leftWall.receiveShadow = true;
    this.container.add(leftWall);

    const rightWallGeo = new THREE.PlaneGeometry(18, 3.5);
    const rightWall = new THREE.Mesh(rightWallGeo, wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(lx + 4, 1.75, lz);
    rightWall.receiveShadow = true;
    this.container.add(rightWall);

    const backWallGeo = new THREE.PlaneGeometry(8, 3.5);
    const backWall = new THREE.Mesh(backWallGeo, wallMat);
    backWall.position.set(lx, 1.75, lz - 9);
    backWall.receiveShadow = true;
    this.container.add(backWall);

    // Ceiling
    const ceilingGeo = new THREE.PlaneGeometry(8, 18);
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.9
    });
    const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(lx, 3.5, lz);
    this.container.add(ceiling);

    // 2. Left Wall Mirror (highly metallic plane)
    const mirrorGeo = new THREE.PlaneGeometry(5, 3.0);
    const mirrorMat = new THREE.MeshStandardMaterial({
      color: 0x888888,
      roughness: 0.05,
      metalness: 0.95
    });
    const mirror = new THREE.Mesh(mirrorGeo, mirrorMat);
    mirror.position.set(lx - 3.99, 1.6, lz);
    mirror.rotation.y = Math.PI / 2;
    this.container.add(mirror);

    // 3. Center Display Table (4m x 1m x 0.9m)
    const tableGeo = new THREE.BoxGeometry(1.2, 0.8, 4.0);
    const tableMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.85,
      metalness: 0.8
    });
    const table = new THREE.Mesh(tableGeo, tableMat);
    table.position.set(lx, 0.4, lz);
    table.castShadow = true;
    table.receiveShadow = true;
    this.container.add(table);

    // Product placeholders on the table (mesh representations)
    // T-shirt (thin slab)
    const teeGeo = new THREE.BoxGeometry(0.5, 0.03, 0.5);
    const teeMat = new THREE.MeshStandardMaterial({ color: 0x1d1d1d, roughness: 0.8 });
    const teeMesh = new THREE.Mesh(teeGeo, teeMat);
    teeMesh.position.set(lx, 0.81, lz - 1.2);
    this.container.add(teeMesh);

    // Bomber Jacket (larger slab)
    const jacketGeo = new THREE.BoxGeometry(0.6, 0.06, 0.7);
    const jacketMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const jacketMesh = new THREE.Mesh(jacketGeo, jacketMat);
    jacketMesh.position.set(lx, 0.83, lz + 1.2);
    this.container.add(jacketMesh);

    // Pedestal and Ring
    const pedGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.15, 16);
    const pedMesh = new THREE.Mesh(pedGeo, wallMat);
    pedMesh.position.set(lx, 0.87, lz);
    this.container.add(pedMesh);

    const ringGeo = new THREE.TorusGeometry(0.04, 0.015, 8, 24);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.9, roughness: 0.1 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(lx, 0.98, lz);
    ringMesh.rotation.x = Math.PI / 4;
    this.container.add(ringMesh);

    // 4. Mannequins (Left Side of room)
    const mannequinPositions = [
      [lx - 2.2, 0, lz - 3],
      [lx - 2.2, 0, lz],
      [lx - 2.2, 0, lz + 3]
    ];
    const mannequinColors = [0x1d1d1d, 0x111111, 0x1a1a1a];

    mannequinPositions.forEach((pos, idx) => {
      const mannequin = createMannequin('male', mannequinColors[idx]);
      mannequin.position.set(...pos);
      // Face inward slightly
      mannequin.rotation.y = Math.PI / 4;
      this.container.add(mannequin);
      this.mannequins.push(mannequin);
    });

    // 5. Built-in Illuminated Shelving (Right Wall)
    // Shelves structure
    const shelfGeo = new THREE.BoxGeometry(0.4, 0.05, 4.0);
    const shelfMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0d, roughness: 0.9 });
    
    // Draw 3 shelves levels
    const shelfHeights = [0.8, 1.6, 2.4];
    shelfHeights.forEach(h => {
      const shelf = new THREE.Mesh(shelfGeo, shelfMat);
      shelf.position.set(lx + 3.8, h, lz - 1.0);
      shelf.receiveShadow = true;
      this.container.add(shelf);

      // Warm strip glow representation (Yellow emissive strips)
      const glowGeo = new THREE.PlaneGeometry(3.9, 0.02);
      const glowMat = new THREE.MeshBasicMaterial({ color: COLORS.amber });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.set(lx + 3.61, h - 0.03, lz - 1.0);
      glow.rotation.y = -Math.PI / 2;
      this.container.add(glow);

      // Folded clothes on shelf
      const foldedClothesGeo = new THREE.BoxGeometry(0.28, 0.12, 0.45);
      const clothesMesh = new THREE.Mesh(foldedClothesGeo, teeMat);
      clothesMesh.position.set(lx + 3.7, h + 0.08, lz - 1.0);
      this.container.add(clothesMesh);
    });

    // 6. Hanging Garment Rail (Right Wall Back)
    const railGroup = new THREE.Group();
    railGroup.position.set(lx + 3.6, 0.0, lz + 2.5);
    
    // Rail stand
    const standGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.8, 8);
    const standL = new THREE.Mesh(standGeo, shelfMat);
    standL.position.set(0, 0.9, -1.5);
    railGroup.add(standL);

    const standR = standL.clone();
    standR.position.z = 1.5;
    railGroup.add(standR);

    const barGeo = new THREE.CylinderGeometry(0.015, 0.015, 3.0, 8);
    const bar = new THREE.Mesh(barGeo, shelfMat);
    bar.rotation.x = Math.PI / 2;
    bar.position.set(0, 1.7, 0);
    railGroup.add(bar);

    // Hanging garments (Swaying flat plane cards)
    const garmentGeo = new THREE.PlaneGeometry(0.5, 1.0);
    const garmentMat = new THREE.MeshStandardMaterial({
      color: 0x151515,
      roughness: 0.9,
      side: THREE.DoubleSide
    });

    for (let i = -1.2; i <= 1.2; i += 0.3) {
      const gMesh = new THREE.Mesh(garmentGeo, garmentMat);
      gMesh.position.set(0, 1.1, i);
      railGroup.add(gMesh);
      this.hangers.push(gMesh);
    }
    this.container.add(railGroup);

    // 7. Large Campaign print on Back Wall
    const campaignGeo = new THREE.PlaneGeometry(5, 3.0);
    const canvasCamp = document.createElement('canvas');
    canvasCamp.width = 512;
    canvasCamp.height = 300;
    const ctxC = canvasCamp.getContext('2d');
    ctxC.fillStyle = '#FF2D2D';
    ctxC.fillRect(0,0,512,300);
    ctxC.fillStyle = '#F5F5F5';
    ctxC.font = 'bold 36px sans-serif';
    ctxC.textAlign = 'center';
    ctxC.fillText('VIARO MENSWEAR', 256, 120);
    ctxC.font = '300 18px sans-serif';
    ctxC.fillText('SS / 26 COLLECTION', 256, 180);
    
    const campTex = new THREE.CanvasTexture(canvasCamp);
    const campMat = new THREE.MeshStandardMaterial({
      map: campTex,
      emissive: 0x110000,
      roughness: 0.5
    });

    const campaignMesh = new THREE.Mesh(campaignGeo, campMat);
    campaignMesh.position.set(lx, 1.75, lz - 8.99);
    this.container.add(campaignMesh);
  }

  update(elapsedTime) {
    // Sway the hanging clothes in a gentle wind
    this.hangers.forEach((hanger, idx) => {
      const offset = idx * 0.45;
      hanger.rotation.z = Math.sin(elapsedTime * 2.0 + offset) * 0.05;
    });
  }

  setVisibility(visible) {
    this.container.visible = visible;
  }
}
