// Overlays Manager for VIARO® Immersive
import { PRODUCTS, COLORS } from '../config.js';
import * as THREE from 'three';

export class OverlaysManager {
  constructor(cartManager) {
    this.cartManager = cartManager;
    this.cardLayer = document.getElementById('product-cards-layer');
    this.scrollIndicator = document.getElementById('scroll-indicator');
    this.heroPanel = document.getElementById('hero-title-panel');
    
    this.catalogPanel = document.getElementById('catalog-overlay-panel');
    this.aboutPanel = document.getElementById('office-about-panel');
    this.contactPanel = document.getElementById('office-contact-panel');

    this.productCards = [];
    this.initProductCards();
    this.initCatalogGrid();
  }

  initProductCards() {
    // Generate card divs for each product in config
    PRODUCTS.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.id = `card-${p.id}`;
      card.innerHTML = `
        <div class="product-card-title">${p.name}</div>
        <div class="product-card-price">$${p.price}</div>
        <div class="product-card-desc">${p.desc}</div>
        <button class="add-to-cart-btn interactive" data-id="${p.id}">ADD TO BAG</button>
      `;

      // Bind Add to Cart event
      const btn = card.querySelector('.add-to-cart-btn');
      btn.addEventListener('click', () => {
        this.cartManager.addItem(p);
      });

      this.cardLayer.appendChild(card);
      this.productCards.push({
        element: card,
        product: p,
        vector: new THREE.Vector3(...p.pos3D),
        sceneType: p.scene
      });
    });
  }

  initCatalogGrid() {
    // Create direct items in Catalog Grid
    const items = [
      { id: "m-tee", name: "Charcoal Crewneck Tee", price: "$180", imgColor: "#1d1d1d" },
      { id: "m-bomber", name: "Nightfall Bomber Jacket", price: "$750", imgColor: "#111111" },
      { id: "m-ring", name: "V-Mark Signet Ring", price: "$320", imgColor: "#2a2a2a" },
      { id: "w-blazer", name: "Eclipse Tailored Blazer", price: "$680", imgColor: "#1c1c1c" },
      { id: "w-dress", name: "Charcoal Slip Dress", price: "$490", imgColor: "#141414" },
      { id: "w-necklace", name: "Eclipse Chain Necklace", price: "$420", imgColor: "#2d2d2d" }
    ];

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'catalog-item-card';
      card.innerHTML = `
        <div class="catalog-item-img" style="background-color: ${item.imgColor}"></div>
        <div class="catalog-item-name">${item.name}</div>
        <div class="catalog-item-price">${item.price}</div>
      `;

      card.addEventListener('click', () => {
        // Find product
        const p = PRODUCTS.find(prod => prod.id === item.id);
        if (p) this.cartManager.addItem(p);
      });

      this.catalogPanel.appendChild(card);
    });
  }

  /**
   * Project 3D vector coordinates into 2D viewport coordinates and apply positions to HTML cards
   */
  updateProductCardPositions(camera) {
    const tempV = new THREE.Vector3();

    this.productCards.forEach(item => {
      tempV.copy(item.vector);
      // Project to camera frustum NDC space (-1.0 to 1.0)
      tempV.project(camera);

      // Check if behind the camera
      const isBehind = tempV.z > 1.0;

      // Map to pixel width/height coords
      const x = (tempV.x * 0.5 + 0.5) * window.innerWidth;
      const y = (-(tempV.y * 0.5) + 0.5) * window.innerHeight;

      // Position absolute element
      item.element.style.left = `${x - 140}px`; // half of 280px card width
      item.element.style.top = `${y - 120}px`;

      // Determine visibility
      const activeState = this.currentActiveScene === item.sceneType;
      const onScreen = Math.abs(tempV.x) < 0.9 && Math.abs(tempV.y) < 0.9;

      if (activeState && onScreen && !isBehind) {
        item.element.classList.add('visible');
      } else {
        item.element.classList.remove('visible');
      }
    });
  }

  /**
   * Standard overlays management depending on scroll percentage progress
   */
  update(progress, camera) {
    // Determine active subscene categories
    if (progress < 0.15) {
      this.currentActiveScene = "hero";
    } else if (progress >= 0.24 && progress <= 0.46) {
      this.currentActiveScene = "men";
    } else if (progress >= 0.54 && progress <= 0.76) {
      this.currentActiveScene = "women";
    } else if (progress >= 0.77 && progress <= 0.86) {
      this.currentActiveScene = "catalog";
    } else if (progress >= 0.92) {
      this.currentActiveScene = "office";
    } else {
      this.currentActiveScene = "transition";
    }

    // Update 3D card layout position
    this.updateProductCardPositions(camera);

    // 1. Hero text overlay fade
    if (progress < 0.10) {
      this.heroPanel.classList.add('active');
    } else {
      this.heroPanel.classList.remove('active');
    }

    // 2. Scroll indicator fade
    if (progress < 0.05) {
      this.scrollIndicator.classList.add('active');
    } else {
      this.scrollIndicator.classList.remove('active');
    }

    // 3. Catalog Panel activation
    if (this.currentActiveScene === "catalog") {
      this.catalogPanel.classList.add('active');
    } else {
      this.catalogPanel.classList.remove('active');
    }

    // 4. Office Panels activation (About us and Contact)
    if (progress >= 0.94) {
      this.aboutPanel.classList.add('active');
      this.contactPanel.classList.add('active');
    } else {
      this.aboutPanel.classList.remove('active');
      this.contactPanel.classList.remove('active');
    }
  }
}
