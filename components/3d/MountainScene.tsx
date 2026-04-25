"use client";

import { useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import * as THREE from "three";

function buildScene(): {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  dispose: () => void;
  updateScroll: (y: number) => void;
} {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xb8d4e8, 14, 32);

  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.set(0, 1.5, 8);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights
  const ambient = new THREE.AmbientLight(0xffd9a0, 0.5);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xffb347, 1.8);
  sun.position.set(5, 8, 3);
  sun.castShadow = true;
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0x87ceeb, 0.6);
  fill.position.set(-3, 3, -5);
  scene.add(fill);

  const point = new THREE.PointLight(0xff9966, 1.0, 50);
  point.position.set(0, 10, 5);
  scene.add(point);

  // Helper: make a mountain cone
  function makeMountain(
    x: number, y: number, z: number,
    sx: number, sy: number, sz: number,
    color: number,
    snowCapColor = 0xf0f4f8
  ) {
    const geo = new THREE.ConeGeometry(1, 2, 8);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.05 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    mesh.castShadow = true;
    scene.add(mesh);

    // snow cap
    const capGeo = new THREE.ConeGeometry(0.35, 0.6, 8);
    const capMat = new THREE.MeshStandardMaterial({ color: snowCapColor, roughness: 0.8 });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.set(x, y + sy * 0.9, z);
    cap.scale.set(sx * 0.42, 1, sz * 0.42);
    scene.add(cap);
  }

  // Main mountains
  makeMountain(0,    -0.5,  0,  2.5, 4,   2.5, 0x4a5568);
  makeMountain(-3,  -1,   -2,  2,   3.2, 2,   0x5a6b7a);
  makeMountain(3.5, -1.2, -1,  1.8, 2.8, 1.8, 0x627080);

  // Background mountains
  makeMountain(-6, -1.5, -5,  2.2, 3.5, 2.2, 0x6b7d8e);
  makeMountain(6,  -1.8, -6,  2.5, 4,   2.5, 0x7a8d9e);
  makeMountain(1,  -2,   -8,  3,   5,   3,   0x8a9dae);
  makeMountain(-1.5, -2, -9,  2.8, 4.5, 2.8, 0x95a8b8);

  // Terrain
  const terrainGeo = new THREE.PlaneGeometry(20, 20, 40, 40);
  const pos = terrainGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i,
      Math.sin(x * 0.5) * 0.5 +
      Math.cos(y * 0.3) * 0.4 +
      Math.sin((x + y) * 0.2) * 0.3
    );
  }
  pos.needsUpdate = true;
  terrainGeo.computeVertexNormals();
  const terrainMat = new THREE.MeshStandardMaterial({ color: 0x3d5a3e, roughness: 1 });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.rotation.x = -Math.PI / 2;
  terrain.position.y = -2;
  terrain.receiveShadow = true;
  scene.add(terrain);

  // Stars (Points)
  const starGeo = new THREE.BufferGeometry();
  const starCount = 2500;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3]     = (Math.random() - 0.5) * 120;
    starPositions[i * 3 + 1] = Math.random() * 40 + 5;
    starPositions[i * 3 + 2] = (Math.random() - 0.5) * 120;
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, sizeAttenuation: true });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Clouds (sphere clusters)
  function makeCloud(cx: number, cy: number, cz: number, opacity: number) {
    const group = new THREE.Group();
    const offsets = [
      [0, 0, 0, 1.2], [-1.2, -0.3, 0, 0.9], [1.2, -0.3, 0, 0.9],
      [0, -0.4, 0.6, 0.8], [0, 0.3, -0.4, 0.7],
    ] as [number, number, number, number][];
    for (const [ox, oy, oz, r] of offsets) {
      const geo = new THREE.SphereGeometry(r, 7, 7);
      const mat = new THREE.MeshStandardMaterial({
        color: 0xf0ece6, transparent: true, opacity, roughness: 1, metalness: 0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(ox, oy, oz);
      group.add(mesh);
    }
    group.position.set(cx, cy, cz);
    scene.add(group);
    return group;
  }

  const cloud1 = makeCloud(-4, 3, -5, 0.4);
  const cloud2 = makeCloud(5, 4, -8, 0.3);
  const cloud3 = makeCloud(0, 5, -10, 0.35);

  let frameId: number;
  let scrollY = 0;

  function animate(t: number) {
    frameId = requestAnimationFrame(animate);
    const time = t * 0.001;

    // Drift clouds
    cloud1.position.x = -4 + Math.sin(time * 0.1) * 0.5;
    cloud2.position.x = 5  + Math.sin(time * 0.08 + 1) * 0.6;
    cloud3.position.x = 0  + Math.sin(time * 0.06 + 2) * 0.4;

    // Twinkle stars
    starMat.opacity = 0.7 + Math.sin(time * 0.5) * 0.3;

    // Scroll-driven camera
    camera.position.y = 1.5 - scrollY * 0.003;
    camera.position.z = 8 + scrollY * 0.005;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);

  function updateScroll(y: number) {
    scrollY = y;
  }

  function dispose() {
    cancelAnimationFrame(frameId);
    renderer.dispose();
  }

  return { renderer, scene, camera, dispose, updateScroll };
}

export interface MountainSceneHandle {
  updateScroll: (y: number) => void;
}

const MountainScene = forwardRef<MountainSceneHandle>((_, ref) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<ReturnType<typeof buildScene> | null>(null);

  // Expose updateScroll to parent without any React re-render
  useImperativeHandle(ref, () => ({
    updateScroll(y: number) {
      stateRef.current?.updateScroll(y);
    },
  }));

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const state = buildScene();
    stateRef.current = state;

    const { renderer } = state;

    function resize() {
      const w = container!.clientWidth;
      const h = container!.clientHeight;
      renderer.setSize(w, h);
      state.camera.aspect = w / h;
      state.camera.updateProjectionMatrix();
    }

    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    return () => {
      ro.disconnect();
      state.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
});

MountainScene.displayName = "MountainScene";
export default MountainScene;
