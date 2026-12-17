import { useEffect, useRef, useState } from "react";
import type * as Three from "three";

type PixelPortraitProps = {
  src: string;
  alt: string;
};

type Pixel = {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  lum: number;
  baseR: number;
  baseG: number;
  baseB: number;
};

const COLUMNS = 96;
const PIXEL_SIZE = 0.14;
const PIXEL_GAP = 0.02;
const STEP = PIXEL_SIZE + PIXEL_GAP;
const RIPPLE_RADIUS = 3;
const RIPPLE_CENTER = 0.5;
const RIPPLE_FREQUENCY = 4.5;
const RIPPLE_SPEED = 4.5;
const RIPPLE_HEIGHT = 0.35;
const RIPPLE_SCALE = 0.45;
const RIPPLE_SHIFT = 0.12;
const RIPPLE_BRIGHTNESS = 0.4;
const LERP_SPEED = 0.12;
const FOV = 45;
const BACKGROUND_CUTOFF = 24;
const FIT_PADDING = 1.06;

const setup = (
  THREE: typeof import("three"),
  container: HTMLDivElement,
  image: HTMLImageElement,
  onReady: () => void
) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.className = "pixel-portrait-canvas";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
  const dummy = new THREE.Object3D();

  const hitPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  scene.add(hitPlane);

  const raycaster = new THREE.Raycaster();
  const mouseNDC = new THREE.Vector2(999, 999);
  const cursorWorld = new THREE.Vector3(9999, 9999, 0);

  let pixels: Pixel[] = [];
  let mesh: Three.InstancedMesh | null = null;
  let raf = 0;
  let lastAspect = 0;
  let disposed = false;
  let pointerActive = false;
  let intensity = 0;
  let elapsed = 0;
  let lastTime = performance.now();

  const reducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  const lowColor = new THREE.Color();
  const highColor = new THREE.Color();
  const mixColor = new THREE.Color();

  const readPalette = () => {
    const styles = getComputedStyle(container);

    return {
      low: styles.getPropertyValue("--pixel-low").trim() || "#2f4a18",
      high: styles.getPropertyValue("--pixel-high").trim() || "#b7f36b",
    };
  };

  const applyTint = () => {
    const target = mesh;
    if (!target) return;

    const { low, high } = readPalette();
    lowColor.set(low);
    highColor.set(high);

    pixels.forEach((pixel, index) => {
      mixColor.lerpColors(lowColor, highColor, pixel.lum);
      pixel.baseR = mixColor.r;
      pixel.baseG = mixColor.g;
      pixel.baseB = mixColor.b;
      target.setColorAt(index, mixColor);
    });

    if (target.instanceColor) target.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
  };

  const buildGrid = () => {
    if (disposed || !image.complete || !image.naturalWidth) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width < 40 || height < 40) return;

    const frameAspect = width / height;
    const cols = COLUMNS;
    const rows = Math.max(16, Math.round(cols / frameAspect));

    const canvas = document.createElement("canvas");
    canvas.width = cols;
    canvas.height = rows;
    const context = canvas.getContext("2d");
    if (!context) return;

    const naturalWidth = image.naturalWidth;
    const naturalHeight = image.naturalHeight;
    const sourceAspect = naturalWidth / naturalHeight;
    let sourceX = 0;
    let sourceY = 0;
    let sourceWidth = naturalWidth;
    let sourceHeight = naturalHeight;

    if (sourceAspect > frameAspect) {
      sourceWidth = sourceHeight * frameAspect;
      sourceX = (naturalWidth - sourceWidth) / 2;
    } else {
      sourceHeight = sourceWidth / frameAspect;
    }

    if (Math.abs(frameAspect - 1) < 0.06 && sourceHeight < naturalHeight) {
      sourceY = (naturalHeight - sourceHeight) * 0.2;
    }

    context.drawImage(
      image,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      0,
      0,
      cols,
      rows
    );

    let data: Uint8ClampedArray;
    try {
      data = context.getImageData(0, 0, cols, rows).data;
    } catch {
      return;
    }

    const backgroundSamples = [
      [0, 0],
      [cols - 1, 0],
      [0, 1],
      [cols - 1, 1],
      [0, 2],
      [cols - 1, 2],
    ];
    const background = [0, 1, 2].map((channel) => {
      let total = 0;

      for (const [x, y] of backgroundSamples) {
        total += data[(y * cols + x) * 4 + channel];
      }

      return total / backgroundSamples.length;
    });

    const nextPixels: Pixel[] = [];

    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const index = (y * cols + x) * 4;
        if (data[index + 3] < 20) continue;

        const red = data[index];
        const green = data[index + 1];
        const blue = data[index + 2];
        const redDelta = red - background[0];
        const greenDelta = green - background[1];
        const blueDelta = blue - background[2];
        const distance = Math.sqrt(
          redDelta * redDelta +
            greenDelta * greenDelta +
            blueDelta * blueDelta
        );

        if (distance < BACKGROUND_CUTOFF) continue;

        const luminance =
          (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
        const homeX = (x - cols / 2 + 0.5) * STEP;
        const homeY = (rows / 2 - y - 0.5) * STEP;

        nextPixels.push({
          homeX,
          homeY,
          x: homeX,
          y: homeY,
          z: 0,
          scale: 1,
          lum: luminance,
          baseR: 1,
          baseG: 1,
          baseB: 1,
        });
      }
    }

    if (nextPixels.length === 0) return;

    if (mesh) {
      scene.remove(mesh);
      mesh.geometry.dispose();
      (mesh.material as Three.Material).dispose();
      mesh.dispose();
      mesh = null;
    }

    pixels = nextPixels;

    const geometry = new THREE.PlaneGeometry(PIXEL_SIZE, PIXEL_SIZE);
    const material = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
    });
    const nextMesh = new THREE.InstancedMesh(
      geometry,
      material,
      pixels.length
    );
    nextMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(nextMesh);
    mesh = nextMesh;

    const gridHeight = rows * STEP;
    const distance =
      ((gridHeight * FIT_PADDING) / 2) /
      Math.tan(((FOV * Math.PI) / 180) / 2);

    camera.aspect = frameAspect;
    camera.position.set(0, 0, distance);
    camera.lookAt(0, 0, 0);
    camera.near = 0.1;
    camera.far = distance + 20;
    camera.updateProjectionMatrix();

    pixels.forEach((pixel, index) => {
      dummy.position.set(pixel.homeX, pixel.homeY, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      nextMesh.setMatrixAt(index, dummy.matrix);
    });
    nextMesh.instanceMatrix.needsUpdate = true;

    lastAspect = frameAspect;
    container.dataset.pixelCount = String(pixels.length);

    applyTint();
    onReady();
  };

  const animate = () => {
    raf = 0;
    const target = mesh;
    if (!target) return;

    const now = performance.now();
    const delta = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += delta;

    const targetIntensity = pointerActive ? 1 : 0;
    intensity += (targetIntensity - intensity) * Math.min(1, delta * 6);

    let moving = false;

    for (let i = 0; i < pixels.length; i += 1) {
      const pixel = pixels[i];
      const deltaX = pixel.homeX - cursorWorld.x;
      const deltaY = pixel.homeY - cursorWorld.y;
      const distance = Math.hypot(deltaX, deltaY);
      const falloff =
        Math.max(0, 1 - distance / RIPPLE_RADIUS) *
        Math.min(1, distance / RIPPLE_CENTER);
      const wavePhase =
        Math.sin(distance * RIPPLE_FREQUENCY - elapsed * RIPPLE_SPEED) *
        intensity *
        falloff;

      const targetZ = wavePhase * RIPPLE_HEIGHT;
      const targetScale = 1 + wavePhase * RIPPLE_SCALE;
      const radialShift =
        distance > 0.0001 ? (wavePhase * RIPPLE_SHIFT) / distance : 0;
      const targetX = pixel.homeX + deltaX * radialShift;
      const targetY = pixel.homeY + deltaY * radialShift;

      pixel.x += (targetX - pixel.x) * LERP_SPEED;
      pixel.y += (targetY - pixel.y) * LERP_SPEED;
      pixel.z += (targetZ - pixel.z) * LERP_SPEED;
      pixel.scale += (targetScale - pixel.scale) * LERP_SPEED;

      if (
        Math.abs(targetX - pixel.x) > 0.0005 ||
        Math.abs(targetY - pixel.y) > 0.0005 ||
        Math.abs(targetZ - pixel.z) > 0.0005 ||
        Math.abs(targetScale - pixel.scale) > 0.0005
      ) {
        moving = true;
      }

      dummy.position.set(pixel.x, pixel.y, pixel.z);
      dummy.scale.setScalar(pixel.scale);
      dummy.updateMatrix();
      target.setMatrixAt(i, dummy.matrix);

      const brightness = 1 + wavePhase * RIPPLE_BRIGHTNESS;
      mixColor.setRGB(
        Math.min(1, pixel.baseR * brightness),
        Math.min(1, pixel.baseG * brightness),
        Math.min(1, pixel.baseB * brightness)
      );
      target.setColorAt(i, mixColor);
    }

    target.instanceMatrix.needsUpdate = true;
    if (target.instanceColor) target.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);

    if (pointerActive || intensity > 0.01 || moving) {
      raf = requestAnimationFrame(animate);
    }
  };

  const startLoop = () => {
    if (reducedMotion || raf) return;
    lastTime = performance.now();
    raf = requestAnimationFrame(animate);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    mouseNDC.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouseNDC.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouseNDC, camera);
    const hit = raycaster.intersectObject(hitPlane, false)[0];

    if (hit) {
      cursorWorld.copy(hit.point);
      pointerActive = true;
      startLoop();
    }
  };

  const onPointerLeave = () => {
    pointerActive = false;
    startLoop();
  };

  const resize = () => {
    if (disposed) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width < 40 || height < 40) return;

    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const aspect = width / height;
    if (!mesh || Math.abs(aspect - lastAspect) > 0.06) {
      buildGrid();
    } else {
      renderer.render(scene, camera);
    }
  };

  const onImageLoad = () => {
    if (!disposed) resize();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  if (!reducedMotion) {
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);
  }

  const themeObserver = new MutationObserver(applyTint);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  if (image.complete && image.naturalWidth) {
    resize();
  } else {
    image.addEventListener("load", onImageLoad, { once: true });
  }

  return () => {
    disposed = true;

    if (raf) cancelAnimationFrame(raf);
    image.removeEventListener("load", onImageLoad);
    renderer.domElement.removeEventListener("pointermove", onPointerMove);
    renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
    resizeObserver.disconnect();
    themeObserver.disconnect();

    if (mesh) {
      scene.remove(mesh);
      mesh.geometry.dispose();
      (mesh.material as Three.Material).dispose();
      mesh.dispose();
      mesh = null;
    }

    hitPlane.geometry.dispose();
    (hitPlane.material as Three.Material).dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
};

const PixelPortrait = ({ src, alt }: PixelPortraitProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;

    if (!container || !image) return;

    // jsdom and browsers without WebGL keep the plain image fallback.
    if (typeof WebGLRenderingContext === "undefined") return;

    let disposed = false;
    let cleanup: (() => void) | null = null;

    setReady(false);

    const boot = async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        cleanup = setup(THREE, container, image, () => {
          if (!disposed) setReady(true);
        });
      } catch {
        // Keep the fallback image if Three.js or WebGL is unavailable.
      }
    };

    boot();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [src]);

  return (
    <div
      className="pixel-portrait"
      ref={containerRef}
      data-pixel-ready={ready ? "true" : undefined}
    >
      <img
        ref={imageRef}
        className={`pixel-portrait-source${ready ? " is-hidden" : ""}`}
        src={src}
        alt={alt}
        decoding="async"
      />
    </div>
  );
};

export default PixelPortrait;
