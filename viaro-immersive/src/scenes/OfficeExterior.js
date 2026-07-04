// Office Exterior for VIARO® Immersive
import * as THREE from 'three';
import { COLORS } from '../config.js';

export class OfficeExteriorScene {
  constructor(scene) {
    this.scene = scene;
    this.container = new THREE.Group();
    this.scene.add(this.container);

    this.revolvingDoorParts = [];

    this.initScene();
  }

  initScene() {
    // Local coordinates:
    // Origin: X = 40, Y = 0, Z = -18.
    const lx = 40;
    const lz = -18;

    // 1. Street Asphalt Connection
    const asphaltGeo = new THREE.PlaneGeometry(12, 10);
    const asphaltMat = new THREE.MeshStandardMaterial({
      color: 0x080808,
      roughness: 0.25,
      metalness: 0.6
    });
    const asphalt = new THREE.Mesh(asphaltGeo, asphaltMat);
    asphalt.rotation.x = -Math.PI / 2;
    asphalt.position.set(lx, 0.005, lz);
    asphalt.receiveShadow = true;
    this.container.add(asphalt);

    // Concrete Sidewalk (raised slightly)
    const curbGeo = new THREE.BoxGeometry(12, 0.1, 4.0);
    const curbMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.7
    });
    const curb = new THREE.Mesh(curbGeo, curbMat);
    curb.position.set(lx, 0.05, lz - 2.0);
    curb.receiveShadow = true;
    this.container.add(curb);

    // 2. 5-Story Building Facade
    // Matte black steel framework (Main facade wall)
    const facadeGeo = new THREE.BoxGeometry(12, 25, 4);
    const facadeMat = new THREE.MeshStandardMaterial({
      color: 0x070707,
      roughness: 0.9,
      metalness: 0.2
    });
    const facade = new THREE.Mesh(facadeGeo, facadeMat);
    facade.position.set(lx, 12.5, lz - 6);
    facade.castShadow = true;
    facade.receiveShadow = true;
    this.container.add(facade);

    // Embossed metal letters on ground floor: "VIARO"
    const canvasLogo = document.createElement('canvas');
    canvasLogo.width = 512;
    canvasLogo.height = 128;
    const ctxL = canvasLogo.getContext('2d');
    ctxL.fillStyle = '#070707';
    ctxL.fillRect(0,0,512,128);
    ctxL.fillStyle = '#cccccc'; // Brushed steel color
    ctxL.font = 'bold 80px sans-serif';
    ctxL.textAlign = 'center';
    ctxL.textBaseline = 'middle';
    ctxL.fillText('VIARO', 256, 64);
    
    const logoTex = new THREE.CanvasTexture(canvasLogo);
    const logoMat = new THREE.MeshStandardMaterial({
      map: logoTex,
      roughness: 0.15,
      metalness: 0.9
    });
    const logoPlane = new THREE.PlaneGeometry(6, 1.5);
    const logoMesh = new THREE.Mesh(logoPlane, logoMat);
    logoMesh.position.set(lx, 5.2, lz - 3.99);
    this.container.add(logoMesh);

    // 3. Glass Windows on Upper Floors (Grid overlay)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
      roughness: 0.02,
      transmission: 0.95
    });

    const windowGeo = new THREE.PlaneGeometry(10, 16);
    const windows = new THREE.Mesh(windowGeo, glassMat);
    windows.position.set(lx, 15, lz - 3.98);
    this.container.add(windows);

    // Warm silhouette backboards inside building to give depth
    const canvasSil = document.createElement('canvas');
    canvasSil.width = 512;
    canvasSil.height = 512;
    const ctxSil = canvasSil.getContext('2d');
    // Warm interior ambient color
    ctxSil.fillStyle = 'rgba(255, 179, 0, 0.15)';
    ctxSil.fillRect(0,0,512,512);
    // Draw window grids and office silhouettes
    ctxSil.strokeStyle = '#050505';
    ctxSil.lineWidth = 10;
    // vertical grid lines
    ctxSil.strokeRect(0,0,512,512);
    for (let i = 128; i < 512; i += 128) {
      ctxSil.beginPath(); ctxSil.moveTo(i, 0); ctxSil.lineTo(i, 512); ctxSil.stroke();
      ctxSil.beginPath(); ctxSil.moveTo(0, i); ctxSil.lineTo(512, i); ctxSil.stroke();
    }
    // Draw some simple abstract square silhouettes
    ctxSil.fillStyle = 'rgba(0,0,0,0.5)';
    ctxSil.fillRect(50, 80, 40, 60);
    ctxSil.fillRect(200, 220, 60, 40);
    ctxSil.fillRect(380, 90, 50, 80);

    const silTex = new THREE.CanvasTexture(canvasSil);
    const silMat = new THREE.MeshBasicMaterial({ map: silTex });
    const silBackboard = new THREE.Mesh(new THREE.PlaneGeometry(9.8, 15.8), silMat);
    silBackboard.position.set(lx, 15, lz - 4.1);
    this.container.add(silBackboard);

    // 4. Main Entrance Glass Revolving Door
    const rDoorGroup = new THREE.Group();
    rDoorGroup.position.set(lx, 1.25, lz - 3.8);
    this.container.add(rDoorGroup);

    // Outer cylindrical frame
    const cylinderFrameGeo = new THREE.CylinderGeometry(1.2, 1.2, 2.5, 32, 1, true);
    const frameWireMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.9,
      side: THREE.DoubleSide
    });
    const doorFrame = new THREE.Mesh(cylinderFrameGeo, glassMat);
    doorFrame.castShadow = true;
    rDoorGroup.add(doorFrame);

    // Revolving core rotor (Spins)
    this.rotor = new THREE.Group();
    rDoorGroup.add(this.rotor);

    // Center rod
    const rodGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.5, 8);
    const rod = new THREE.Mesh(rodGeo, frameWireMat);
    this.rotor.add(rod);

    // 3 glass panels (at 120 degree offsets)
    const doorPanelGeo = new THREE.PlaneGeometry(1.1, 2.3);
    const pMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.15,
      roughness: 0.08,
      transmission: 0.95,
      side: THREE.DoubleSide
    });

    for (let i = 0; i < 3; i++) {
      const pMesh = new THREE.Mesh(doorPanelGeo, pMat);
      
      const angle = (i * Math.PI * 2) / 3;
      pMesh.position.set(Math.sin(angle) * 0.55, 0, Math.cos(angle) * 0.55);
      pMesh.rotation.y = angle + Math.PI / 2;
      pMesh.castShadow = true;
      this.rotor.add(pMesh);

      // V-mark etching representation (fine white line on door panels)
      const etch = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.PlaneGeometry(0.3, 0.3)),
        new THREE.LineBasicMaterial({ color: 0xffffff })
      );
      etch.position.set(0, 0, 0.01);
      pMesh.add(etch);
    }

    // Flanking Red Neon Strips
    const neonGeo = new THREE.CylinderGeometry(0.02, 0.02, 2.5, 8);
    const neonMat = new THREE.MeshBasicMaterial({ color: COLORS.accent });
    
    const neonL = new THREE.Mesh(neonGeo, neonMat);
    neonL.position.set(lx - 1.4, 1.25, lz - 3.7);
    this.container.add(neonL);

    const neonR = neonL.clone();
    neonR.position.x = lx + 1.4;
    this.container.add(neonR);

    // 5. Exterior Planting (Planters + trees)
    const planterGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.6, 16);
    const planterMat = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.8 });
    
    const treeGeo = new THREE.CylinderGeometry(0.02, 0.4, 2.2, 8);
    const treeMat = new THREE.MeshStandardMaterial({ color: 0x080808, roughness: 0.95 });

    const planterL = new THREE.Mesh(planterGeo, planterMat);
    planterL.position.set(lx - 3.2, 0.3, lz - 2.5);
    planterL.castShadow = true;
    this.container.add(planterL);

    const treeL = new THREE.Mesh(treeGeo, treeMat);
    treeL.position.set(lx - 3.2, 1.2, lz - 2.5);
    treeL.castShadow = true;
    this.container.add(treeL);

    const planterR = planterL.clone();
    planterR.position.x = lx + 3.2;
    this.container.add(planterR);

    const treeR = treeL.clone();
    treeR.position.x = lx + 3.2;
    this.container.add(treeR);
  }

  /**
   * Revolving door rotates slowly
   */
  update(elapsedTime) {
    if (this.rotor) {
      // Spins faster if camera is near
      this.rotor.rotation.y = elapsedTime * 0.4;
    }
  }

  setVisibility(visible) {
    this.container.visible = visible;
  }
}
