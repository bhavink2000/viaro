// VIARO® Immersive Configuration

export const COLORS = {
  bg: 0x0D0D0D,       // Matte Black
  accent: 0xFF2D2D,   // VIARO Red
  text: 0xF5F5F5,     // Off White
  amber: 0xFFB300,    // Warm street lighting
  warmLight: 0xFFF1E0 // Store Warm Light (3200K equivalent)
};

// 24 camera waypoints mapping scroll progress (0.0 to 1.0) to [positionX, positionY, positionZ] and [lookAtX, lookAtY, lookAtZ]
export const WAYPOINTS = [
  // Scene 1: Times Square NYC Hero Entry (Progress 0.0 - 0.15)
  { progress: 0.0,  pos: [0, 1.8, 45],    look: [0, 1.8, -10] },
  { progress: 0.05, pos: [0.5, 1.8, 42],  look: [0, 2.0, -10] },
  { progress: 0.10, pos: [-0.5, 1.8, 38], look: [0, 1.9, -5] },
  { progress: 0.15, pos: [0, 1.8, 32],    look: [0, 1.8, 0] },

  // Scene 2: Drone Zoom to Store / Transition (Progress 0.15 - 0.25)
  { progress: 0.18, pos: [0, 15, 25],     look: [0, 1.8, 0] }, // Rise up above street
  { progress: 0.21, pos: [0, 25, 15],     look: [0, 1.5, -5] }, // High view
  { progress: 0.23, pos: [0, 8, 8],       look: [-2, 1.8, -12] }, // Dive towards Men's store door
  { progress: 0.25, pos: [-2, 1.8, -12.5],look: [-2, 1.8, -25] }, // Arrived inside Men's entrance

  // Scene 3: Men's Store Interior (Progress 0.25 - 0.45)
  { progress: 0.30, pos: [-2, 1.8, -18],  look: [-2, 1.8, -35] }, // Move in, look straight
  { progress: 0.35, pos: [-3, 1.8, -22],  look: [-6, 1.7, -25] }, // Look left at mannequins
  { progress: 0.40, pos: [-1, 1.8, -26],  look: [2, 1.7, -26] }, // Look right at illuminated shelving
  { progress: 0.45, pos: [-2, 1.8, -32],  look: [-2, 1.8, -38] }, // Move near back campaign wall

  // Scene 4: Drone Out & Lateral Move to Women's Store (Progress 0.45 - 0.55)
  { progress: 0.48, pos: [-2, 2.0, -13],  look: [-2, 1.8, 0] }, // Exit back through door
  { progress: 0.51, pos: [5, 6, 2],       look: [8, 1.8, -12] }, // Drone lateral sweep
  { progress: 0.55, pos: [12, 1.8, -12.5],look: [12, 1.8, -25] }, // Arrive inside Women's entrance

  // Scene 5: Women's Store Interior (Progress 0.55 - 0.75)
  { progress: 0.60, pos: [12, 1.8, -17],   look: [12, 1.8, -35] }, // Move in, look straight
  { progress: 0.65, pos: [10, 1.8, -22],   look: [7, 1.7, -22] }, // Look left at blazers & photography
  { progress: 0.70, pos: [13.5, 1.8, -26], look: [16, 1.8, -26] }, // Look right at accessory cabinet
  { progress: 0.75, pos: [12, 1.8, -31],   look: [12, 1.8, -38] }, // Reach back wall

  // Scene 6: Main Catalog Area / Transition (Progress 0.75 - 0.85)
  { progress: 0.78, pos: [12, 2.5, -12],   look: [25, 2.0, -12] }, // Out of women's store, slide right
  { progress: 0.82, pos: [22, 1.8, -12],   look: [25, 2.0, -18] }, // Focus center statement wall
  { progress: 0.85, pos: [28, 1.8, -12],   look: [28, 2.0, -25] }, // Facing catalog screen

  // Scene 7: Office Exterior (Progress 0.85 - 0.92)
  { progress: 0.88, pos: [40, 2.2, -6],    look: [40, 2.2, -25] }, // HQ building frontage
  { progress: 0.90, pos: [40, 10.0, -12],  look: [40, 6.0, -25] }, // Tilt up at 5-story building
  { progress: 0.92, pos: [40, 1.8, -15],   look: [40, 1.8, -22] }, // Back down to revolving door

  // Scene 8: Office Interior / Contact / About (Progress 0.92 - 1.0)
  { progress: 0.94, pos: [40, 1.8, -23.5], look: [40, 1.8, -32] }, // Enter office lobby
  { progress: 0.96, pos: [38, 1.8, -27],   look: [34, 1.8, -27] }, // Pan left towards About wall
  { progress: 0.98, pos: [42, 1.8, -27],   look: [46, 1.8, -27] }, // Pan right towards meeting room / contact desk
  { progress: 1.0,  pos: [40, 1.8, -30],   look: [40, 1.8, -45] }  // Sit facing the back city window
];

// Product listings with metadata for floating UI and cart addition
export const PRODUCTS = [
  // Men's Products
  {
    id: "m-tee",
    name: "Charcoal Crewneck Tee",
    price: 180,
    scene: "men",
    pos3D: [-3, 1.1, -26], // 3D coordinates in store scene space
    desc: "100% heavy organic combed cotton. Pre-shrunk, tailored boxy fit with dropped shoulders and thick ribbed neck. Made in Portugal."
  },
  {
    id: "m-bomber",
    name: "Nightfall Bomber Jacket",
    price: 750,
    scene: "men",
    pos3D: [-1.2, 1.2, -22],
    desc: "Water-resistant tech shell with matte black finish. Primaloft insulation, brushed metal hardware and minimal branding."
  },
  {
    id: "m-ring",
    name: "V-Mark Signet Ring",
    price: 320,
    scene: "men",
    pos3D: [-2.0, 1.0, -26],
    desc: "Recycled sterling silver. Engraved structural V-mark with polished facets and raw textured band details."
  },

  // Women's Products
  {
    id: "w-blazer",
    name: "Eclipse Tailored Blazer",
    price: 680,
    scene: "women",
    pos3D: [11.0, 1.2, -22],
    desc: "Italian wool blend structure. Structured shoulders, hidden button placket, inside pocket and silk lining."
  },
  {
    id: "w-dress",
    name: "Charcoal Slip Dress",
    price: 490,
    scene: "women",
    pos3D: [12.2, 1.1, -22],
    desc: "100% mulberry silk. Low back cut, bias draped fit, matte black hardware adjustment on thin straps."
  },
  {
    id: "w-necklace",
    name: "Eclipse Chain Necklace",
    price: 420,
    scene: "women",
    pos3D: [12.8, 1.1, -26],
    desc: "Interlocking solid silver links with integrated red enamel clasp. Individually hand-finished in Soho NYC."
  }
];

// Catalog items for Scene 6 Grid View
export const CATALOG_ITEMS = [
  { id: "m-tee", name: "Charcoal Crewneck Tee", price: "$180", category: "Men's Wear", imgColor: "#1d1d1d" },
  { id: "m-bomber", name: "Nightfall Bomber Jacket", price: "$750", category: "Men's Wear", imgColor: "#111111" },
  { id: "m-ring", name: "V-Mark Signet Ring", price: "$320", category: "Accessories", imgColor: "#2a2a2a" },
  { id: "w-blazer", name: "Eclipse Tailored Blazer", price: "$680", category: "Women's Wear", imgColor: "#1c1c1c" },
  { id: "w-dress", name: "Charcoal Slip Dress", price: "$490", category: "Women's Wear", imgColor: "#141414" },
  { id: "w-necklace", name: "Eclipse Chain Necklace", price: "$420", category: "Accessories", imgColor: "#2d2d2d" }
];
