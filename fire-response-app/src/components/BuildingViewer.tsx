import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Building, SafetyAsset } from '../types';

interface BuildingViewerProps {
  building: Building;
  onAssetClick: (asset: SafetyAsset) => void;
}

const ASSET_COLORS: Record<string, number> = {
  fire_exit: 0xff0000,
  sprinkler: 0x0000ff,
  hydrant: 0x00ffff,
  gas_shutoff: 0xffa500,
  stairwell: 0x00ff00,
};

interface MarkerObject extends THREE.Mesh {
  assetId: string;
}

export default function BuildingViewer({
  building,
  onAssetClick,
}: BuildingViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const markersRef = useRef<MarkerObject[]>([]);
  const [modelLoaded, setModelLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1e293b);
    scene.fog = new THREE.Fog(0x1e293b, 100, 500);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 20, 30);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight
    );
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(50, 50, 50);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const groundGeometry = new THREE.PlaneGeometry(200, 200);
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.2,
      roughness: 0.8,
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = false;
    controls.autoRotateSpeed = 2;
    controls.enableZoom = true;
    controls.enablePan = true;
    controlsRef.current = controls;

    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    const loader = new GLTFLoader();
    loader.load(
      building.modelPath || building.modelUrl || `/models/${building.id}.glb`,
      (gltf) => {
        const model = gltf.scene;
        model.castShadow = true;
        model.receiveShadow = true;
        model.traverse((node) => {
          if (node instanceof THREE.Mesh) {
            node.castShadow = true;
            node.receiveShadow = true;
          }
        });
        scene.add(model);

        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const fov = camera.fov * (Math.PI / 180);
        let cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2));
        cameraZ *= 1.5;
        camera.position.set(center.x, center.y + 10, center.z + cameraZ);
        controls.target.copy(center);
        controls.update();

        setModelLoaded(true);
      },
      undefined,
      (error) => {
        console.error('Error loading model:', error);
      }
    );

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(markersRef.current);

      if (intersects.length > 0) {
        const clicked = intersects[0].object as MarkerObject;
        const asset = building.safetyAssets.find((a) => a.id === clicked.assetId);
        if (asset) {
          onAssetClick(asset);
        }
      }
    };

    renderer.domElement.addEventListener('click', onMouseClick);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', onMouseClick);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [building]);

  useEffect(() => {
    if (!sceneRef.current || !modelLoaded) return;

    markersRef.current.forEach((marker) => {
      sceneRef.current?.remove(marker);
    });
    markersRef.current = [];

    building.safetyAssets.forEach((asset) => {
  const color = ASSET_COLORS[asset.type] || 0xffffff;
  const geometry = new THREE.SphereGeometry(0.8, 32, 32);
  const material = new THREE.MeshStandardMaterial({
    color,
    metalness: 0.8,
    roughness: 0.2,
    emissive: color,
    emissiveIntensity: 0.5,
  });
  const marker = new THREE.Mesh(geometry, material);
  (marker as unknown as MarkerObject).assetId = asset.id;
  marker.position.set(asset.position.x, asset.position.y, asset.position.z);
  marker.castShadow = true;
  marker.receiveShadow = true;
      const ringGeometry = new THREE.TorusGeometry(1.2, 0.2, 16, 32);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.6,
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2.5;
      marker.add(ring);

      sceneRef.current?.add(marker);
     markersRef.current.push(marker as unknown as MarkerObject);
    });
  }, [building, modelLoaded]);

  return (
    <div className="w-full h-full relative bg-gradient-to-b from-slate-800 to-slate-900">
      <div ref={containerRef} className="w-full h-full" />

      {!modelLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
          <div className="bg-slate-800 p-8 rounded-lg">
            <div className="w-12 h-12 border-4 border-slate-600 border-t-red-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-center">Loading 3D Model...</p>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 bg-black/60 text-xs text-slate-300 p-3 rounded backdrop-blur">
        <p>🖱️ Rotate: Drag | Zoom: Scroll | Pan: Right-Click</p>
        <p>👆 Tap markers for details</p>
      </div>

      <div className="absolute top-4 left-4 bg-black/60 text-sm p-4 rounded backdrop-blur max-w-xs">
        <h2 className="font-bold text-lg">{building.name}</h2>
        <p className="text-slate-300 text-xs mt-1">{building.address}</p>
        <p className="text-slate-400 text-xs mt-2">{building.totalFloors} Floors</p>
      </div>
    </div>
  );
}