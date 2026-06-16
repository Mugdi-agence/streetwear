"use client";

import { useGLTF } from "@react-three/drei";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const Scene = () => {
  const { scene } = useGLTF("/shoes.glb");
  const meshRef = useRef();

  useEffect(() => {
    if (!meshRef.current) return;

    gsap.set(meshRef.current.position, { x: 1, y: -1, z: 0 });
    gsap.set(meshRef.current.rotation, {
      x: Math.PI / 5,
      y: -Math.PI / 4,
      z: Math.PI / 4,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "header",
        start: "top top",
        end: "+=300%",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl.to(meshRef.current.position, {
      x: -5,
      z: 1,
      y: 0,
      ease: "power2.inOut",
    })
      .to(
        meshRef.current.rotation,
        {
          x: Math.PI / 6,
          y: Math.PI / 4,
          z: -Math.PI / 6,
          ease: "power2.inOut",
        },
        "<"
      )
      .to(meshRef.current.position, {
        x: -4,
        z: 0,
        y: -0.5,
        ease: "power2.inOut",
      })
      .to(
        meshRef.current.rotation,
        {
          x: Math.PI / 20,
          y: Math.PI / 4,
          z: -Math.PI / 6,
          ease: "power2.inOut",
        },
        "<"
      );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [scene]);

  return (
    <primitive
      ref={meshRef}
      object={scene}
      position={[1, -1, 0]}
      rotation={[Math.PI / 5, -Math.PI / 4, Math.PI / 4]}
      scale={[1.2, 1.2, 1.2]}
    />
  );
};

export default Scene;