"use client";

import React, { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import Scene from "./scene";

function LoadGate({ onLoaded }) {
  const { active, loaded, total } = useProgress();

  useEffect(() => {
    // plus robuste que `progress === 100`, qui peut rater des arrondis
    if (!active && total > 0 && loaded === total) {
      onLoaded();
    }
  }, [active, loaded, total, onLoaded]);

  return null;
}

const Renderer = ({ onLoaded }) => {
  return (
    <Canvas
      style={{
        width: "100%",
        height: "100vh",
        position: "sticky",
        top: 0,
        left: 0,
        display: "block",
        pointerEvents: "none",
        zIndex: 0,
      }}
      camera={{ fov: 45, position: [0, 5, 10] }}
    >
      <Suspense fallback={null}>
        <LoadGate onLoaded={onLoaded} />
        <Scene />
      </Suspense>

      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <directionalLight position={[-5, 2, -5]} intensity={0.8} />
    </Canvas>
  );
};

export default Renderer;