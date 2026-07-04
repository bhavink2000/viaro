// Office Interior for VIARO® Immersive
import * as THREE from 'three';
import { COLORS } from '../config.js';
import { createHerringboneTexture } from '../utils/loader.js';

export class OfficeInteriorScene {
  constructor(scene) {
    this.scene = scene;
    this.container = new THREE.Group();
    this.scene.add(this.container);

    this.initScene();
  }

  initScene() {
    // Local coordinates:
    // Office origin: X = 40, Y = 0, Z = -28.
    const lx = 40;
    const lz = -28;

    // 1. Office Shell (Floor, Walls, Ceiling)
    // Floor: Herringbone dark wood pattern
    const floorGeo = new THREE.PlaneGeometry(10, 16);
    const woodTex = createHerringboneTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.25,
      metalness: 0.4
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

    const leftWallGeo = new THREE.PlaneGeometry(16, 3.5);
    const leftWall = new THREE.Mesh(leftWallGeo, wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(lx - 5, 1.75, lz);
    leftWall.receiveShadow = true;
    this.container.add(leftWall);

    const rightWallGeo = new THREE.PlaneGeometry(16, 3.5);
    const rightWall = new THREE.Mesh(rightWallGeo, wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(lx + 5, 1.75, lz);
    rightWall.receiveShadow = true;
    this.container.add(rightWall);

    // Back Wall with large window frame
    const backWallMat = new THREE.MeshStandardMaterial({ color: 0x070707, roughness: 0.9 });
    // Left column
    const colL = new THREE.Mesh(new THREE.BoxGeometry(2, 3.5, 0.5), backWallMat);
    colL.position.set(lx - 4, 1.75, lz - 8);
    this.container.add(colL);

    // Right column
    const colR = colL.clone();
    colR.position.x = lx + 4;
    this.container.add(colR);

    // Header lintel
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(10, 0.7, 0.5), backWallMat);
    lintel.position.set(lx, 3.15, lz - 8);
    this.container.add(lintel);

    // Sill base
    const sill = new THREE.Mesh(new THREE.BoxGeometry(10, 0.4, 0.5), backWallMat);
    sill.position.set(lx, 0.2, lz - 8);
    this.container.add(sill);

    // Window Glass
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.15,
      transmission: 0.95,
      roughness: 0.05
    });
    const winGeo = new THREE.PlaneGeometry(6, 2.6);
    const windowMesh = new THREE.Mesh(winGeo, glassMat);
    windowMesh.position.set(lx, 1.6, lz - 7.99);
    this.container.add(windowMesh);

    // Backdrop City View (Times Square night skyline texture far back)
    const cityPlaneGeo = new THREE.PlaneGeometry(24, 12);
    const canvasCity = document.createElement('canvas');
    canvasCity.width = 512;
    canvasCity.height = 256;
    const ctxCity = canvasCity.getContext('2d');
    ctxCity.fillStyle = '#06060c';
    ctxCity.fillRect(0,0,512,256);
    
    // Draw abstract skyline and yellow window dots
    ctxCity.fillStyle = '#020205';
    ctxCity.fillRect(40, 80, 80, 180);
    ctxCity.fillRect(160, 40, 100, 220);
    ctxCity.fillRect(320, 120, 70, 140);
    ctxCity.fillRect(420, 90, 60, 170);

    // Dots
    ctxCity.fillStyle = 'rgba(255, 179, 0, 0.6)';
    for (let i = 0; i < 60; i++) {
      ctxCity.fillRect(
        Math.random() * 400 + 50,
        Math.random() * 150 + 80,
        3,
        3
      );
    }
    const cityTex = new THREE.CanvasTexture(canvasCity);
    const cityMat = new THREE.MeshBasicMaterial({ map: cityTex });
    const cityMesh = new THREE.Mesh(cityPlaneGeo, cityMat);
    cityMesh.position.set(lx, 2.5, lz - 16.0); // placed far behind window
    this.container.add(cityMesh);

    // Ceiling
    const ceilingGeo = new THREE.PlaneGeometry(10, 16);
    const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x080808, roughness: 0.9 });
    const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(lx, 3.5, lz);
    this.container.add(ceiling);

    // 2. Reception Desk (Long black stone desk)
    const deskGeo = new THREE.BoxGeometry(4.2, 0.95, 1.1);
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.1,
      metalness: 0.8
    });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(lx, 0.475, lz - 4);
    desk.castShadow = true;
    desk.receiveShadow = true;
    this.container.add(desk);

    // Monitor on desk
    const monBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 8), deskMat);
    monBase.position.set(lx, 1.025, lz - 4);
    this.container.add(monBase);
    
    const monScreen = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, 0.03), deskMat);
    monScreen.position.set(lx, 1.2, lz - 4);
    this.container.add(monScreen);

    // Backlit VIARO logo behind reception desk
    const canvasLogo = document.createElement('canvas');
    canvasLogo.width = 256;
    canvasLogo.height = 128;
    const ctxL = canvasLogo.getContext('2d');
    ctxL.fillStyle = '#050505';
    ctxL.fillRect(0,0,256,128);
    ctxL.fillStyle = '#FF2D2D'; // VIARO Red logo
    ctxL.font = 'bold 36px sans-serif';
    ctxL.textAlign = 'center';
    ctxL.textBaseline = 'middle';
    ctxL.fillText('VIARO', 128, 64);
    const logoTex = new THREE.CanvasTexture(canvasLogo);
    const logoMat = new THREE.MeshBasicMaterial({
      map: logoTex,
      transparent: true
    });
    
    const logoPlane = new THREE.PlaneGeometry(1.6, 0.8);
    const logoMesh = new THREE.Mesh(logoPlane, logoMat);
    logoMesh.position.set(lx, 1.8, lz - 4.56);
    this.container.add(logoMesh);

    // 3. Left Wall Gallery (4 Framed Prints)
    const galleryPositions = [
      [lx - 4.99, 1.8, lz - 3.5],
      [lx - 4.99, 1.8, lz - 1.2],
      [lx - 4.99, 1.8, lz + 1.2],
      [lx - 4.99, 1.8, lz + 3.5]
    ];
    
    galleryPositions.forEach((pos, idx) => {
      const artGeo = new THREE.PlaneGeometry(1.2, 1.5);
      const canvasArt = document.createElement('canvas');
      canvasArt.width = 120;
      canvasArt.height = 150;
      const ctxArt = canvasArt.getContext('2d');
      ctxArt.fillStyle = '#0F0F0F';
      ctxArt.fillRect(0,0,120,150);
      ctxArt.strokeStyle = '#cccccc';
      ctxArt.lineWidth = 1;
      ctxArt.strokeRect(5,5,110,140);
      
      // Simple vertical brand graphic lines
      ctxArt.fillStyle = idx % 2 === 0 ? '#FF2D2D' : '#666';
      ctxArt.fillRect(40, 30, 40, 90);
      
      const artTex = new THREE.CanvasTexture(canvasArt);
      const artMat = new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.4 });
      const artMesh = new THREE.Mesh(artGeo, artMat);
      artMesh.position.set(...pos);
      artMesh.rotation.y = Math.PI / 2;
      this.container.add(artMesh);
    });

    // 4. Right Wall Glass Meeting Room
    const partGlass = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 3.0), glassMat);
    partGlass.position.set(lx + 4.99, 1.5, lz);
    partGlass.rotation.y = -Math.PI / 2;
    this.container.add(partGlass);

    // Meeting table (visible through glass)
    const meetTable = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.75, 2.5), deskMat);
    meetTable.position.set(lx + 7.0, 0.375, lz);
    this.container.add(meetTable);

    // Whiteboard on meeting room far wall
    const wbGeo = new THREE.PlaneGeometry(2.0, 1.2);
    const canvasWb = document.createElement('canvas');
    canvasWb.width = 256;
    canvasWb.height = 150;
    const ctxWb = canvasWb.getContext('2d');
    ctxWb.fillStyle = '#F5F5F5';
    ctxWb.fillRect(0,0,256,150);
    ctxWb.fillStyle = '#050505';
    ctxWb.font = '14px sans-serif';
    ctxWb.fillText('VIARO STRATEGY 2026', 20, 40);
    ctxWb.fillRect(20, 50, 180, 2);
    ctxWb.fillText('- Monochromatic lines', 20, 80);
    ctxWb.fillText('- High-end scroll flow', 20, 110);
    const wbTex = new THREE.CanvasTexture(canvasWb);
    
    const wbMesh = new THREE.Mesh(wbGeo, new THREE.MeshStandardMaterial({ map: wbTex, roughness: 0.1 }));
    wbMesh.position.set(lx + 8.99, 1.8, lz);
    wbMesh.rotation.y = -Math.PI / 2;
    this.container.add(wbMesh);

    // 5. Center Sofas and Coffee table
    const sofaGeo = new THREE.BoxGeometry(1.6, 0.45, 0.7);
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.95 });
    
    const sofaL = new THREE.Mesh(sofaGeo, sofaMat);
    sofaL.position.set(lx - 1.8, 0.225, lz + 2.5);
    this.container.add(sofaL);

    const sofaR = sofaL.clone();
    sofaR.position.x = lx + 1.8;
    this.container.add(sofaR);

    // Coffee table
    const coffeeGeo = new THREE.BoxGeometry(1.4, 0.3, 0.8);
    const coffeeMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0d, roughness: 0.8 });
    const coffee = new THREE.Mesh(coffeeGeo, coffeeMat);
    coffee.position.set(lx, 0.15, lz + 2.5);
    this.container.add(coffee);
  }

  update(elapsedTime) {
    // Idle transitions if any
  }

  setVisibility(visible) {
    this.container.visible = visible;
  }
}
