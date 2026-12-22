import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildCharacter } from "../../shared/character/character.js";
import { animateCharacter } from "../../shared/character/driver.js";

const W = 220, H = 300;

// The clips' own 3D character, posed idle and breathing, so the outfit looks exactly as it will on video.
export default function OutfitPreview({ outfit }) {
  const canvas = useRef(null);
  const me = useRef(null);

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true, alpha: true });
    } catch {
      setFailed(true); // no WebGL here: the rest of the editor still works
      return;
    }
    renderer.setSize(W, H, false);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    // same pixel-space orthographic camera as the clips: x right, screen y = -world y
    const camera = new THREE.OrthographicCamera(0, W, 0, -H, -2000, 2000);
    camera.position.z = 1000;
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(3, 5, 7);
    scene.add(sun);
    const char = buildCharacter(THREE, outfit);
    me.current = char;
    scene.add(char.root);
    const pose = animateCharacter(char, {
      poseKeys: [[0, "idle"], [10, "idle"]],
      placeKeys: [[0, [W / 2, H - 16, 64]], [10, [W / 2, H - 16, 64]]],
      end: 10,
      blinks: [2.5, 6.8],
    });
    let raf;
    const loop = (ms) => {
      pose((ms / 1000) % 10);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      renderer.dispose();
    };
    // built once; outfit changes go through setOutfit below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (outfit) me.current?.setOutfit(outfit);
  }, [outfit]);

  if (failed) return <p className="p-4 text-center text-sm text-subtle">เบราว์เซอร์นี้แสดง 3D ไม่ได้ (ไม่มี WebGL)</p>;
  return <canvas ref={canvas} style={{ width: W, height: H }} aria-label={`ตัวละครชุด ${outfit}`} />;
}
