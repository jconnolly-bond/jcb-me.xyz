"use client";

import { useEffect } from "react";

import { Canvas } from "@react-three/fiber";
import { PresentationControls } from "@react-three/drei";

import Orbit from "@/app/components/nav/orbit";
import { ArrowLeft, ArrowRight, MousePointerClick } from "lucide-react";

const Nav = () => {

  useEffect(() => {
    // Set cursor style to grab on mount
    // Allows cursor state to be more easily set by other components
    document.body.style.cursor = "grab";
  }, []);

  return (
    <div id="canvas-container" className="w-screen max-w-screen h-screen prose prose-standard">
      <Canvas camera={{ near: 1, far: 100, position: [0, 0, 75] }} className="touch-none">
        <PresentationControls enabled cursor={false} global speed={3} damping={0} polar={[0, 0]}>
          <Orbit links={[{ href: "/cv" }, { href: "/github", hardLink: true }, { href: "/linkedin", hardLink: true }]} />
        </PresentationControls>
      </Canvas>
      <div className="absolute top-[50%] justify-self-center justify-items-center pointer-events-none">
        <div className="flex items-center gap-1"><MousePointerClick /><span>select to navigate</span></div>
        <div className="flex items-center gap-1"><ArrowLeft /><span>drag to spin</span><ArrowRight /></div>
      </div>
    </div>
  );
};

export default Nav;