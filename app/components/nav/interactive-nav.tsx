"use client";

import { Ref, useEffect, useState } from "react";

import { Canvas } from "@react-three/fiber";
import { PresentationControls } from "@react-three/drei";
import { FullGestureState, useDrag } from "@use-gesture/react";
import { ArrowLeft, ArrowRight, MousePointerClick } from "lucide-react";

import Orbit from "@/app/components/nav/orbit";

import "./nav.css";

const InteractiveNav = () => {

  const [canvasContainer, setCanvasContainer] = useState<HTMLDivElement>(null!);
  const [dragging, setDragging] = useState<boolean>(false);

  const handleDrag = (event: FullGestureState<"drag">) => {
    setDragging(event.active);
  };
  useDrag(handleDrag, { target: canvasContainer });

  useEffect(() => {
    // Set cursor style to grab on mount
    // Allows cursor state to be more easily set by other components
    document.body.style.cursor = "grab";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <div ref={setCanvasContainer as Ref<HTMLDivElement>} id="canvas-container" className="w-screen max-w-screen h-screen prose prose-standard touch-none">
      <Canvas camera={{ near: 1, far: 100, position: [0, 0, 75] }} className="touch-none">
        <PresentationControls enabled cursor={false} global speed={3} damping={0} polar={[0, 0]}>
          <Orbit links={[{ href: "/cv" }, { href: "/projects" }, { href: "/github", hardLink: true }, { href: "/linkedin", hardLink: true }]} />
        </PresentationControls>
      </Canvas>
      <div className={`absolute top-[60%] justify-self-center justify-items-center pointer-events-none ${dragging ? "opacity-20 blur-[1px]" : "custom-transition delay-1000 duration-5000"}`}>
        <div className="flex items-center gap-1"><MousePointerClick /><span>select to navigate</span></div>
        <div className="flex items-center gap-1"><ArrowLeft /><span>drag to spin</span><ArrowRight /></div>
      </div>
    </div>
  );
};

export default InteractiveNav;