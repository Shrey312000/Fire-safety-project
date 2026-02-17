# 🚒 Fire Response Building Viewer - Tech Stack & Architecture Guide

## ✅ Recommended Technology Stack

### **Frontend Framework: React + TypeScript**
- **Why React?** Component-based, large ecosystem, excellent for interactive UIs
- **Why TypeScript?** Type safety, better IDE support, fewer runtime bugs
- **Mobile/Tablet Support:** Works natively on all devices with responsive design

### **3D Graphics: Three.js**
- **GLB Model Loading:** Native support for modern 3D model format
- **Performance:** Optimized for mobile/tablet devices
- **Interactivity:** Built-in controls (rotate, zoom, pan)
- **Markers/Annotations:** Easy to place interactive elements on 3D scene

### **State Management: Zustand or React Context**
- Lightweight, no boilerplate
- Perfect for managing: building selection, marker data, selected assets, UI state

### **UI Component Library: shadcn/ui + Tailwind CSS**
- Pre-built accessible components
- Responsive by default
- Professional styling
- Touch-friendly for tablets/mobile

### **Mapping (Address → Building): Nominatim API + Local Database**
- Nominatim: Free reverse geocoding (address lookup)
- Store building metadata in JSON/SQLite for offline access
- Or integrate with property management database

### **Build Tool: Vite**
- Fast development server
- Optimized production builds
- Great mobile performance

### **Backend (Optional for MVP):** Node.js + Express
- Or use Firebase for serverless approach
- API for: loading buildings, fetching safety asset data

---

## 📁 Project Structure

```
fire-response-app/
├── public/
│   └── buildings/              # GLB files stored here
│       ├── 123-main-st.glb
│       ├── 456-oak-ave.glb
│       └── metadata.json       # Building registry
├── src/
│   ├── components/
│   │   ├── BuildingViewer.tsx  # 3D viewer component
│   │   ├── AddressInput.tsx    # Address search/selection
│   │   ├── SafetyAssetPanel.tsx# Details panel
│   │   ├── MarkerOverlay.tsx   # Colored dots overlay
│   │   └── FireRouteViewer.tsx # Route planning
│   ├── hooks/
│   │   ├── useThreeScene.ts    # Three.js setup
│   │   ├── useBuilding.ts      # Building data fetch
│   │   └── useMarkers.ts       # Marker state management
│   ├── stores/
│   │   └── appStore.ts         # Zustand store
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── utils/
│   │   ├── modelLoader.ts      # GLB loading logic
│   │   └── markerManager.ts    # Marker placement/interaction
│   ├── App.tsx
│   └── main.tsx
├── server/
│   └── api.js                  # Optional backend
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎯 Core Features Implementation Breakdown

### 1. **Address Input & Building Retrieval**
```typescript
// Address → Building Lookup
const buildings = {
  "123 Main St": {
    id: "bld_001",
    name: "Downtown Station",
    modelUrl: "/buildings/123-main-st.glb",
    floors: 5,
    address: "123 Main St, City, State"
  }
}

// User types address → fuzzy search buildings → load GLB
```

### 2. **3D Viewer with Three.js**
- Load GLB model
- Add OrbitControls for rotate/zoom/pan
- Camera positioned to frame entire building
- Touch controls for mobile/tablet

### 3. **Safety Asset Markers**
```typescript
interface SafetyAsset {
  id: string;
  type: 'fire_exit' | 'sprinkler' | 'hydrant' | 'gas_shutoff' | 'stairwell';
  floor: number;
  position: [x: number, y: number, z: number];
  label: string;
  lastInspection: Date;
  status: 'operational' | 'maintenance' | 'unknown';
}

const ASSET_COLORS = {
  fire_exit: 0xFF0000,    // Red
  sprinkler: 0x0000FF,    // Blue
  hydrant: 0x00FFFF,      // Teal
  gas_shutoff: 0xFFA500,  // Orange
  stairwell: 0x00FF00     // Green
}
```

### 4. **Interactive Details Panel**
- Click marker → show panel
- Display: Type, ID, Floor, Inspection Status
- Panel on right side (desktop) or bottom sheet (mobile)

### 5. **Fire Route Planning (Optional MVP)**
- User selects entry point (door)
- Click incident floor
- Highlight optimal path with line/color
- Show floor-to-floor route

---

## 🚀 Getting Started: Quick Setup

### Step 1: Create Project
```bash
npm create vite@latest fire-response-app -- --template react-ts
cd fire-response-app
npm install
```

### Step 2: Install Core Dependencies
```bash
npm install three typescript-three-types zustand
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Step 3: Install UI Components
```bash
npm install @radix-ui/react-dialog @radix-ui/react-select lucide-react
npm install class-variance-authority clsx tailwind-merge
```

### Step 4: Create shadcn UI Setup
```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button input card select dialog
```

---

## 📱 Responsive Design Strategy

### **Desktop (1024px+)**
- 3D viewer: 70% of screen (left side)
- Details panel: 30% (right side)
- Address search: Top bar

### **Tablet (768px - 1023px)**
- 3D viewer: Full width
- Details panel: Overlay (slide from right)
- Bottom sheet for asset info

### **Mobile (< 768px)**
- 3D viewer: Full screen
- Address search: Overlay modal
- Details: Bottom sheet
- Floating action buttons for controls

---

## 🔌 API Data Structure Example

### Building Registry Endpoint
```json
{
  "buildings": [
    {
      "id": "bld_001",
      "name": "Downtown Fire Station",
      "address": "123 Main St",
      "modelPath": "/buildings/123-main-st.glb",
      "floors": 5,
      "safetyAssets": [
        {
          "id": "asset_001",
          "type": "fire_exit",
          "floor": 1,
          "position": [10.5, 0, 15.2],
          "label": "Exit A - Ground Level",
          "status": "operational"
        }
      ]
    }
  ]
}
```

---

## ⚡ Performance Optimization Tips

1. **3D Model Optimization**
   - Use compressed GLB files (glTF compression)
   - Limit polygon count for mobile (< 200k triangles)
   - Use LOD (Level of Detail) for complex buildings

2. **Code Splitting**
   - Load Three.js only when viewer needed
   - Lazy load detailed asset data

3. **Caching**
   - Cache GLB models in browser (IndexedDB)
   - Service Worker for offline access

4. **Touch Performance**
   - Debounce/throttle rotation updates
   - Use passive event listeners
   - Optimize marker rendering (use sprite instead of 3D objects)

---

## 🔒 Data Considerations

- **Offline First:** Store buildings metadata locally
- **Privacy:** Don't expose sensitive building layouts publicly
- **Real-time Updates:** Use WebSockets for live incident updates
- **Audit Trail:** Log all user interactions for safety review

---

## 🎮 Next Steps (After MVP)

1. **Authentication:** User login for responders
2. **Real-time Collaboration:** Multiple responders viewing same building
3. **Incident Dashboard:** Real-time incident tracking
4. **Route Optimization:** AI-powered optimal escape routes
5. **AR Mode:** Augmented reality overlay on actual building
6. **Voice Control:** Hands-free navigation for responders
7. **Thermal Imaging:** Integration with thermal camera feeds

---

## 📚 Helpful Resources

- **Three.js Documentation:** https://threejs.org/docs/
- **React + Three.js:** https://docs.pmnd.rs/react-three-fiber/
- **shadcn/ui Components:** https://ui.shadcn.com/
- **Tailwind CSS:** https://tailwindcss.com/
- **GLB Format Info:** https://www.khronos.org/gltf/

---

## ✨ Recommended Development Path

**Phase 1 (Week 1):** Core infrastructure
- Project setup (Vite + React + TS)
- UI shell (header, address input, panels)
- Basic Three.js scene setup

**Phase 2 (Week 2):** 3D integration
- GLB model loading
- OrbitControls implementation
- Marker placement system

**Phase 3 (Week 3):** Interactivity
- Click detection on markers
- Details panel population
- Address search integration

**Phase 4 (Week 4):** Polish & Routes
- Responsive design refinement
- Fire route visualization
- Performance optimization

---

## 💡 Pro Tips

✅ Start with **one sample building** (GLB file) for testing
✅ Use **Spline, Blender, or SketchUp** to create/export GLB models
✅ Test on **actual tablets/phones early** (performance matters)
✅ Keep **marker data separate** from 3D model (easier to update)
✅ Use **feature flags** for new features during development

---

This setup gives you a **cross-platform app** that works great on web, mobile, and tablets while maintaining professional performance. Ready to build! 🚀
