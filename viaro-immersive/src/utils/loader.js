// Procedural Asset Builders for VIARO® Immersive
import * as THREE from 'three';

/**
 * Creates dynamic canvas textures for Times Square billboards
 */
export function createBillboardTexture(type = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Fill black
  ctx.fillStyle = '#0D0D0D';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Styling helpers
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  switch (type) {
    case 0: // VIARO Logo Red
      ctx.fillStyle = '#FF2D2D';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#F5F5F5';
      ctx.font = 'bold 90px sans-serif';
      ctx.fillText('VIARO', canvas.width / 2, canvas.height / 2 - 50);
      ctx.font = '300 24px sans-serif';
      ctx.fillStyle = 'rgba(245,245,245,0.7)';
      ctx.fillText('LIVE IN STYLE.', canvas.width / 2, canvas.height / 2 + 50);
      break;

    case 1: // Campaign Image Silhouette Men
      // Draw grid lines
      ctx.strokeStyle = 'rgba(255, 45, 45, 0.3)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      // Draw silhouette mannequin shape
      ctx.fillStyle = 'rgba(255, 45, 45, 0.08)';
      ctx.fillRect(40, 200, canvas.width - 80, 600);
      
      ctx.fillStyle = '#F5F5F5';
      ctx.font = 'bold 50px sans-serif';
      ctx.fillText('SS / 26', canvas.width / 2, canvas.height / 2 - 100);
      ctx.fillStyle = '#FF2D2D';
      ctx.font = '700 32px sans-serif';
      ctx.fillText('MENSWEAR', canvas.width / 2, canvas.height / 2);
      ctx.font = '300 18px sans-serif';
      ctx.fillStyle = 'rgba(245,245,245,0.6)';
      ctx.fillText('THE NEW MINIMAL', canvas.width / 2, canvas.height / 2 + 60);
      break;

    case 2: // V-Mark Glowing
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Draw red V mark
      ctx.fillStyle = '#FF2D2D';
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2 - 120, canvas.height / 2 - 150);
      ctx.lineTo(canvas.width / 2 - 60, canvas.height / 2 - 150);
      ctx.lineTo(canvas.width / 2, canvas.height / 2 + 30);
      ctx.lineTo(canvas.width / 2 + 60, canvas.height / 2 - 150);
      ctx.lineTo(canvas.width / 2 + 120, canvas.height / 2 - 150);
      ctx.lineTo(canvas.width / 2, canvas.height / 2 + 150);
      ctx.closePath();
      ctx.fill();
      break;

    case 3: // Campaign Image Silhouette Women
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#FF2D2D';
      ctx.fillRect(0, 0, canvas.width, 10);
      ctx.fillRect(0, canvas.height - 10, canvas.width, 10);
      
      ctx.fillStyle = '#F5F5F5';
      ctx.font = 'bold 50px sans-serif';
      ctx.fillText('VIARO', canvas.width / 2, canvas.height / 2 - 150);
      ctx.font = '700 32px sans-serif';
      ctx.fillText('WOMENSWEAR', canvas.width / 2, canvas.height / 2 - 50);
      ctx.font = '300 18px sans-serif';
      ctx.fillStyle = 'rgba(245,245,245,0.7)';
      ctx.fillText('TAILORED ECLIPSE', canvas.width / 2, canvas.height / 2 + 20);
      ctx.font = '300 14px sans-serif';
      ctx.fillText('104 MERCER ST. SOHO', canvas.width / 2, canvas.height / 2 + 120);
      break;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Creates noise bump texture for wet asphalt reflections
 */
export function createNoiseTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  
  const imgData = ctx.createImageData(canvas.width, canvas.height);
  const data = imgData.data;
  
  for (let i = 0; i < data.length; i += 4) {
    const val = Math.floor(Math.random() * 25);
    data[i] = val;     // R
    data[i + 1] = val; // G
    data[i + 2] = val; // B
    data[i + 3] = 255; // A
  }
  
  ctx.putImageData(imgData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(10, 10);
  return texture;
}

/**
 * Creates concrete wall texture with grid panel details
 */
export function createConcreteTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Grey background
  ctx.fillStyle = '#222222';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Subtle Noise
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 15;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);
  
  // Grid lines
  ctx.strokeStyle = '#151515';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, canvas.width, canvas.height);
  ctx.strokeRect(0, 0, canvas.width / 2, canvas.height / 2);
  ctx.strokeRect(canvas.width / 2, 0, canvas.width / 2, canvas.height / 2);
  ctx.strokeRect(0, canvas.height / 2, canvas.width / 2, canvas.height / 2);
  ctx.strokeRect(canvas.width / 2, canvas.height / 2, canvas.width / 2, canvas.height / 2);
  
  // Screw hole rivets
  ctx.fillStyle = '#111111';
  const holes = [
    [20, 20], [canvas.width - 20, 20],
    [20, canvas.height - 20], [canvas.width - 20, canvas.height - 20],
    [canvas.width/2 - 20, 20], [canvas.width/2 + 20, 20],
    [20, canvas.height/2 - 20], [20, canvas.height/2 + 20]
  ];
  holes.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/**
 * Creates Herringbone Wood floor texture
 */
export function createHerringboneTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Dark floor base
  ctx.fillStyle = '#0c0c0c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw Herringbone pattern
  ctx.strokeStyle = '#171717';
  ctx.lineWidth = 1;
  const w = 64;
  const h = 16;
  
  for (let i = -10; i < canvas.width / w + 10; i++) {
    for (let j = -10; j < canvas.height / h + 10; j++) {
      ctx.save();
      // Draw rectangular parquet planks at 45 degree rotation
      ctx.translate(i * w, j * h);
      ctx.rotate(Math.PI / 4);
      
      // Color variations
      const tone = Math.floor(Math.random() * 20) + 12;
      ctx.fillStyle = `rgb(${tone}, ${tone}, ${tone})`;
      ctx.fillRect(0, 0, w - 2, h - 2);
      ctx.restore();
    }
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/**
 * Procedurally generates a premium, stylized 3D mannequin model
 */
export function createMannequin(gender = 'male', clothingColor = 0x1a1a1a) {
  const group = new THREE.Group();
  
  // Materials
  const matteMannequinMaterial = new THREE.MeshStandardMaterial({
    color: 0x050505,
    roughness: 0.9,
    metalness: 0.1
  });
  
  const clothingMaterial = new THREE.MeshStandardMaterial({
    color: clothingColor,
    roughness: 0.8,
    metalness: 0.05
  });
  
  const chromePedestalMaterial = new THREE.MeshStandardMaterial({
    color: 0xcccccc,
    roughness: 0.15,
    metalness: 0.95
  });

  // 1. Pedestal Base
  const baseGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.02, 32);
  const baseMesh = new THREE.Mesh(baseGeo, chromePedestalMaterial);
  baseMesh.position.y = 0.01;
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // 2. Stand rod
  const standGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.8, 8);
  const standMesh = new THREE.Mesh(standGeo, chromePedestalMaterial);
  standMesh.position.y = 0.4;
  group.add(standMesh);

  // Mannequin Offset scale factors
  const isFemale = gender === 'female';
  const widthScale = isFemale ? 0.85 : 1.0;
  const torsoHeight = isFemale ? 0.55 : 0.62;
  const shoulderWidth = isFemale ? 0.35 : 0.45;
  const waistWidth = isFemale ? 0.22 : 0.32;
  
  // 3. Torso / Body (Upper body mannequin)
  const torsoGeo = new THREE.CylinderGeometry(shoulderWidth / 2, waistWidth / 2, torsoHeight, 16);
  const torsoMesh = new THREE.Mesh(torsoGeo, clothingMaterial);
  torsoMesh.position.y = 1.25;
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  group.add(torsoMesh);

  // 4. Head / Neck
  const neckGeo = new THREE.CylinderGeometry(0.06 * widthScale, 0.07 * widthScale, 0.1, 16);
  const neckMesh = new THREE.Mesh(neckGeo, matteMannequinMaterial);
  neckMesh.position.y = 1.25 + torsoHeight / 2 + 0.05;
  group.add(neckMesh);

  const headGeo = new THREE.SphereGeometry(0.09 * widthScale, 16, 16);
  const headMesh = new THREE.Mesh(headGeo, matteMannequinMaterial);
  headMesh.position.y = neckMesh.position.y + 0.12;
  headMesh.castShadow = true;
  group.add(headMesh);

  // 5. Hip / Legs connection (Hanging stand structure representation)
  const legsGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8);
  const legsMesh = new THREE.Mesh(legsGeo, chromePedestalMaterial);
  legsMesh.position.set(0, 0.7, 0);
  legsMesh.castShadow = true;
  group.add(legsMesh);
  
  return group;
}
