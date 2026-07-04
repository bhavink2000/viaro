// Women's Store Interior for VIARO® Immersive
import * as THREE from 'three';
import { COLORS } from '../config.js';
import { createMannequin } from '../utils/loader.js';

export class WomensStoreScene {
  constructor(scene) {
    this.scene = scene;
    this.container = new THREE.Group();
    // Position inside the right storefront entry
    this.container.position.set(0, 0, 0);
    this.scene.add(this.container);

    this.mannequins = [];

    this.initScene();
  }

  initScene() {
    // Local coordinates:
    // Store origin: X = 12, Y = 0, Z = -26.
    const lx = 12;
    const lz = -26;

    // 1. Store Shell (Floor, Walls, Ceiling)
    // Floor: polished dark concrete with veined texture
    const floorGeo = new THREE.PlaneGeometry(8, 18);
    
    // Create stone-vein canvas texture
    const canvasVein = document.createElement('canvas');
    canvasVein.width = 512;
    canvasVein.height = 512;
    const ctxV = canvasVein.getContext('2d');
    ctxV.fillStyle = '#0f0f0f';
    ctxV.fillRect(0,0,512,512);
    // Draw white hair thin veins
    ctxV.strokeStyle = 'rgba(255,255,255,0.06)';
    ctxV.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      ctxV.beginPath();
      ctxV.moveTo(Math.random() * 512, 0);
      ctxV.bezierCurveTo(Math.random()*512, 100, Math.random()*512, 400, Math.random()*512, 512);
      ctxV.stroke();
    }
    const veinTex = new THREE.CanvasTexture(canvasVein);

    const floorMat = new THREE.MeshStandardMaterial({
      map: veinTex,
      roughness: 0.16,
      metalness: 0.6
    });
    
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(lx, 0.005, lz);
    floor.receiveShadow = true;
    this.container.add(floor);

    // Walls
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

    // 2. Circular Pedestal Table (1.5m diameter, low)
    const tableGeo = new THREE.CylinderGeometry(0.75, 0.75, 0.45, 32);
    const tableMat = new THREE.MeshStandardMaterial({
      color: 0x0d0d0d,
      roughness: 0.9,
      metalness: 0.9
    });
    const table = new THREE.Mesh(tableGeo, tableMat);
    table.position.set(lx, 0.225, lz);
    table.castShadow = true;
    this.container.add(table);

    // Stand support for table
    const standGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.45, 16);
    const stand = new THREE.Mesh(standGeo, tableMat);
    stand.position.set(lx, 0.225, lz);
    this.container.add(stand);

    // Products on Table
    // Eclipse Blazer structured silhouette representation (small folder form)
    const blazerFormGeo = new THREE.BoxGeometry(0.4, 0.5, 0.25);
    const blazerMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const blazerMesh = new THREE.Mesh(blazerFormGeo, blazerMat);
    blazerMesh.position.set(lx - 0.35, 0.65, lz);
    blazerMesh.rotation.y = Math.PI / 6;
    this.container.add(blazerMesh);

    // Chain necklace on bust
    const bustGeo = new THREE.CylinderGeometry(0.08, 0.12, 0.25, 16);
    const bustMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0d, roughness: 0.8 });
    const bust = new THREE.Mesh(bustGeo, bustMat);
    bust.position.set(lx + 0.35, 0.575, lz);
    this.container.add(bust);

    const chainGeo = new THREE.TorusGeometry(0.06, 0.012, 8, 24);
    const chainMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.95, roughness: 0.1 });
    const chain = new THREE.Mesh(chainGeo, chainMat);
    chain.position.set(lx + 0.35, 0.68, lz);
    chain.rotation.x = Math.PI / 3;
    this.container.add(chain);

    // 3. Female Mannequins (Left side of room)
    const mannequinPositions = [
      [lx - 2.2, 0, lz - 3],
      [lx - 2.2, 0, lz],
      [lx - 2.2, 0, lz + 3]
    ];
    const mannequinColors = [0x1c1c1c, 0x141414, 0x181818];

    mannequinPositions.forEach((pos, idx) => {
      const mannequin = createMannequin('female', mannequinColors[idx]);
      mannequin.position.set(...pos);
      mannequin.rotation.y = Math.PI / 3;
      this.container.add(mannequin);
      this.mannequins.push(mannequin);
    });

    // 4. Large framed B&W print (Left Wall)
    const frameGeo = new THREE.PlaneGeometry(3.0, 2.0);
    const canvasFrame = document.createElement('canvas');
    canvasFrame.width = 300;
    canvasFrame.height = 200;
    const ctxF = canvasFrame.getContext('2d');
    ctxF.fillStyle = '#111111';
    ctxF.fillRect(0,0,300,200);
    ctxF.strokeStyle = '#cccccc';
    ctxF.lineWidth = 1;
    ctxF.strokeRect(10,10,280,180);
    ctxF.fillStyle = '#ffffff';
    ctxF.font = '300 24px sans-serif';
    ctxV.textAlign = 'center';
    ctxF.fillText('VIARO ECLIPSE', 150, 100);
    
    const frameTex = new THREE.CanvasTexture(canvasFrame);
    const frameMat = new THREE.MeshStandardMaterial({ map: frameTex, roughness: 0.3 });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.position.set(lx - 3.99, 1.8, lz);
    frameMesh.rotation.y = Math.PI / 2;
    this.container.add(frameMesh);

    // 5. Floor-to-ceiling Cabinet Display (Right Wall)
    const cabGeo = new THREE.BoxGeometry(0.6, 3.0, 4.0);
    const cabMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.9,
      metalness: 0.7
    });
    const cabinet = new THREE.Mesh(cabGeo, cabMat);
    cabinet.position.set(lx + 3.7, 1.5, lz);
    this.container.add(cabinet);

    // Glass front panels
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.15,
      roughness: 0.05,
      transmission: 0.95
    });
    const cabGlassGeo = new THREE.PlaneGeometry(4.0, 3.0);
    const cabGlass = new THREE.Mesh(cabGlassGeo, glassMat);
    cabGlass.position.set(lx + 3.39, 1.5, lz);
    cabGlass.rotation.y = -Math.PI / 2;
    this.container.add(cabGlass);

    // 6. Campaign backlit Panel (Back Wall)
    const campGeo = new THREE.PlaneGeometry(5, 3.0);
    const canvasCamp = document.createElement('canvas');
    canvasCamp.width = 512;
    canvasCamp.height = 300;
    const ctxCamp = canvasCamp.getContext('2d');
    ctxCamp.fillStyle = '#FF2D2D';
    ctxCamp.fillRect(0,0,512,300);
    ctxCamp.fillStyle = '#F5F5F5';
    ctxCamp.font = 'bold 36px sans-serif';
    ctxCamp.textAlign = 'center';
    ctxCamp.fillText('VIARO WOMENS', 256, 120);
    ctxCamp.font = '300 18px sans-serif';
    ctxCamp.fillText('SS / 26 ECLIPSE', 256, 180);
    const campTex = new THREE.CanvasTexture(canvasCamp);
    
    const campMat = new THREE.MeshStandardMaterial({
      map: campTex,
      emissive: 0x110000,
      roughness: 0.5
    });
    const campMesh = new THREE.Mesh(campGeo, campMat);
    campMesh.position.set(lx, 1.75, lz - 8.99);
    this.container.add(campMesh);
  }

  update(elapsedTime) {
    // Idle anims
    const bob = Math.sin(elapsedTime * 1.5) * 0.02;
    this.mannequins.forEach((m, idx) => {
      m.position.y = bob * (idx % 2 === 0 ? 1 : -1);
    });
  }

  setVisibility(visible) {
    this.container.visible = visible;
  }
}
