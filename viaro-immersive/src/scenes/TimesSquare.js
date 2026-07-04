// Times Square Scene for VIARO® Immersive
import * as THREE from 'three';
import { COLORS } from '../config.js';
import { createBillboardTexture, createNoiseTexture } from '../utils/loader.js';

export class TimesSquareScene {
  constructor(scene) {
    this.scene = scene;
    this.container = new THREE.Group();
    this.scene.add(this.container);

    this.billboardTextures = [];
    this.billboardMats = [];

    this.initScene();
  }

  initScene() {
    // 1. Wet Asphalt Ground
    const groundGeo = new THREE.PlaneGeometry(100, 100);
    const noiseTex = createNoiseTexture();
    
    // PBR Ground reflecting street/screen colors
    this.groundMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      roughness: 0.12,
      metalness: 0.8,
      bumpMap: noiseTex,
      bumpScale: 0.015
    });
    
    const ground = new THREE.Mesh(groundGeo, this.groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, 0, 15);
    ground.receiveShadow = true;
    this.container.add(ground);

    // Zebra Crossings (White stripes)
    const stripeGeo = new THREE.PlaneGeometry(0.8, 12);
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0xdcdcdc,
      roughness: 0.7,
      metalness: 0.1
    });

    for (let i = -6; i <= 6; i += 1.5) {
      const stripe = new THREE.Mesh(stripeGeo, stripeMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(i, 0.005, 18);
      stripe.receiveShadow = true;
      this.container.add(stripe);
    }

    // 2. Skyscraper Facades (Left and Right sides)
    const skyscraperGeo = new THREE.BoxGeometry(10, 80, 15);
    const buildingMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.9,
      metalness: 0.1
    });

    // Create 6 Skyscrapers
    const buildingPositions = [
      [-16, 40, 35], [-18, 40, 15], [-16, 40, -5], // Left Row
      [16, 40, 35],  [18, 40, 15],  [16, 40, -5]  // Right Row
    ];

    buildingPositions.forEach((pos, idx) => {
      const bMesh = new THREE.Mesh(skyscraperGeo, buildingMat);
      bMesh.position.set(...pos);
      bMesh.castShadow = true;
      bMesh.receiveShadow = true;
      this.container.add(bMesh);

      // Add Glowing LED Billboard on the facade facing street center
      const billboardGeo = new THREE.PlaneGeometry(7.5, 20);
      const isLeft = pos[0] < 0;
      
      // Cycling billboard texture types
      const texType = idx % 4;
      const bTex = createBillboardTexture(texType);
      this.billboardTextures.push(bTex);

      const bbMat = new THREE.MeshStandardMaterial({
        map: bTex,
        emissiveMap: bTex,
        emissive: 0xffffff,
        emissiveIntensity: 1.3,
        roughness: 0.2,
        metalness: 0.1
      });
      this.billboardMats.push(bbMat);

      const billboard = new THREE.Mesh(billboardGeo, bbMat);
      
      // Position billboards on skyscraper side facing street
      if (isLeft) {
        billboard.position.set(pos[0] + 5.01, 20, pos[2]);
        billboard.rotation.y = Math.PI / 2;
      } else {
        billboard.position.set(pos[0] - 5.01, 20, pos[2]);
        billboard.rotation.y = -Math.PI / 2;
      }
      this.container.add(billboard);
    });

    // 3. Central Flagship Storefront
    this.createFlagshipStorefront();
  }

  createFlagshipStorefront() {
    // Backdrop structural wall
    const storefrontGeo = new THREE.BoxGeometry(30, 8, 4);
    const sfMat = new THREE.MeshStandardMaterial({
      color: 0x0D0D0D, // Brand Matte Black
      roughness: 0.95,
      metalness: 0.05
    });
    const sfWall = new THREE.Mesh(storefrontGeo, sfMat);
    sfWall.position.set(0, 4, -2.5);
    sfWall.castShadow = true;
    sfWall.receiveShadow = true;
    this.container.add(sfWall);

    // Front portal windows & Glass doors
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.25,
      roughness: 0.04,
      metalness: 0.1,
      transmission: 0.95,
      ior: 1.5,
      thickness: 0.2
    });

    const windowGeo = new THREE.PlaneGeometry(12, 4.5);
    const windowGlass = new THREE.Mesh(windowGeo, glassMat);
    windowGlass.position.set(0, 2.25, -0.49);
    this.container.add(windowGlass);

    // Backlit Emissive Channel Letters "VIARO"
    const canvasLogo = document.createElement('canvas');
    canvasLogo.width = 512;
    canvasLogo.height = 128;
    const ctx = canvasLogo.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0,0,512,128);
    ctx.fillStyle = '#FF2D2D'; // VIARO Red backlit
    ctx.font = 'bold 72px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VIARO®', 256, 64);
    
    const logoTex = new THREE.CanvasTexture(canvasLogo);
    const logoMat = new THREE.MeshStandardMaterial({
      map: logoTex,
      emissiveMap: logoTex,
      emissive: COLORS.accent,
      emissiveIntensity: 2.2,
      transparent: true
    });

    const logoPlane = new THREE.PlaneGeometry(6, 1.5);
    const logoMesh = new THREE.Mesh(logoPlane, logoMat);
    logoMesh.position.set(0, 5.8, -0.48);
    this.container.add(logoMesh);

    // Projecting glowing Red V-mark Sign Box
    const signBoxGeo = new THREE.BoxGeometry(0.2, 1.2, 1.2);
    const signBoxMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.8
    });
    const signBox = new THREE.Mesh(signBoxGeo, signBoxMat);
    signBox.position.set(-6.5, 5.5, -0.4);
    this.container.add(signBox);

    // Glowing face of V-mark
    const canvasV = document.createElement('canvas');
    canvasV.width = 128;
    canvasV.height = 128;
    const ctxV = canvasV.getContext('2d');
    ctxV.fillStyle = '#FF2D2D';
    ctxV.fillRect(0,0,128,128);
    ctxV.fillStyle = '#F5F5F5';
    ctxV.font = 'bold 80px sans-serif';
    ctxV.textAlign = 'center';
    ctxV.textBaseline = 'middle';
    ctxV.fillText('V', 64, 64);
    const vTex = new THREE.CanvasTexture(canvasV);
    
    const vMat = new THREE.MeshStandardMaterial({
      map: vTex,
      emissive: COLORS.accent,
      emissiveIntensity: 1.8
    });
    
    const vFaceGeo = new THREE.PlaneGeometry(1.1, 1.1);
    const vFace = new THREE.Mesh(vFaceGeo, vMat);
    vFace.position.set(-6.39, 5.5, -0.4);
    vFace.rotation.y = Math.PI / 2;
    this.container.add(vFace);
  }

  /**
   * Called in animation loop to animate billboard cycles or offsets
   */
  update(elapsedTime) {
    // Rotate textures or pulse emissive levels
    const wave = Math.sin(elapsedTime * 1.5) * 0.15 + 1.25;
    this.billboardMats.forEach((mat, idx) => {
      mat.emissiveIntensity = wave * (idx % 2 === 0 ? 1 : 1.1);
    });
  }

  setVisibility(visible) {
    this.container.visible = visible;
  }
}
