"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { extend, Color, useFrame, ThreeElement } from "@react-three/fiber";
import { Mesh, Spherical, Vector3, MathUtils } from "three";
import { Line2, LineGeometry, LineMaterial } from "three/addons";

import TextBillboard from "@/app/components/base/text-billboard";
import { useCursor } from "@react-three/drei";

extend({ LineGeometry, LineMaterial, Line2 });
declare module "@react-three/fiber" {
  interface ThreeElements {
    lineGeometry: ThreeElement<typeof LineGeometry>
    lineMaterial: ThreeElement<typeof LineMaterial>
    line2: ThreeElement<typeof Line2>
  }
}

const SHOW_DEBUG: boolean = false;

interface Props {
  /** href defining page to navigate to on click */
  href?: string;
  /** Mesh colour */
  colour?: Color,
  /** Background colour */
  bgColour?: Color,
  /** Angle in radians around y-axis */
  theta?: number,
  /** Polar angle in radians from y-axis, π/2 is the midpoint between poles*/
  phi?: number,
  /** Whether to navigate direction to href via window.location instead of app router */
  hardLink?: boolean,
}

const VelocityScalar: number = 25 as const;
const MinDistance: number = 10 as const;
const MaxDistance: number = 20 as const;
const MidDistance: number = (MinDistance + MaxDistance) / 2;

const generateVelocity = (): number => {
  return MathUtils.randFloat(VelocityScalar * 0.75, VelocityScalar * 1.25);
};

const Orbiter = ({ href = "/", hardLink = false, colour = 0xffffff, bgColour = 0x000000, phi = Math.PI / 2, theta = 0 }: Props) => {

  const router = useRouter();

  const [hover, setHover] = useState<boolean>(false);
  useCursor(hover, "pointer", "grab");

  const velocity = useRef<number>(generateVelocity());
  const meshRef = useRef<Mesh>(null!);
  const lineRef = useRef<Line2>(null!);
  const linePositionsRef = useRef<Vector3[]>([new Vector3(), new Vector3()]);

  const position = useMemo(() => new Vector3().setFromSphericalCoords(MidDistance, phi, theta), [phi, theta]);

  useEffect(() => {
    if (!hardLink) return;
    router.prefetch(href);
  }, [router, href, hardLink]);

  const navigate = (event: PointerEvent) => {
    event.stopPropagation();
    if (hardLink) {
      window.location.href = href;
    } else {
      router.push(href);
    }
  };

  useFrame((state, delta) => {
    const spherical = new Spherical().setFromVector3(meshRef.current.position);

    // Re-seed velocity in fixed direction when reaching min/max distance
    if (spherical.radius >= MaxDistance) {
      velocity.current = -Math.abs(generateVelocity());
      spherical.radius = MaxDistance;
    } else if (spherical.radius <= MinDistance) {
      velocity.current = Math.abs(generateVelocity());
      spherical.radius = MinDistance;
    }

    // Apply damping when radius is close to either min or max distance
    const maxDamping = MathUtils.smoothstep(spherical.radius, MinDistance, MaxDistance);
    const minDamping = 1 - maxDamping;
    const damping = Math.min(Math.max(spherical.radius > MidDistance ? minDamping : maxDamping, 0.01), 0.075);

    spherical.radius += velocity.current * damping * delta;
    meshRef.current.position.setFromSphericalCoords(spherical.radius, phi, theta);
  });

  useFrame(() => {
    if (!meshRef.current?.parent) return;

    const [start, end] = linePositionsRef.current;

    // start = orbit mesh position
    start.copy(meshRef.current.parent.position);
    meshRef.current.parent.worldToLocal(start);

    // end = orbiter mesh position
    end.copy(meshRef.current.parent.position);
    meshRef.current.worldToLocal(end);

    lineRef.current.geometry.setFromPoints([start, end]);
  });

  useFrame((state, delta) => {
    const scale = hover ? 1.15 : 1;
    meshRef.current.scale.lerp({ x: scale, y: scale, z: scale }, delta * 5);
  });

  const onPointerEnter = () => setHover(true);
  const onPointerLeave = () => setHover(false);

  return (
    <mesh ref={meshRef} position={position} onClick={navigate} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave}>
      <sphereGeometry />
      <meshBasicMaterial color={colour} />
      <line2 ref={lineRef}>
        <lineGeometry />
        <lineMaterial color={colour} linewidth={2} />
      </line2>
      <TextBillboard label={href.replace("/", "")} position={new Vector3(0, 0.5, 0)} colour={colour} outlineColour={bgColour} />
      {/* Larger hidden mesh to increase clickable area */}
      <mesh scale={3} >
        <sphereGeometry />
        <meshBasicMaterial transparent color="red" opacity={0.5} visible={SHOW_DEBUG} />
      </mesh>
    </mesh>
  );
};

export default Orbiter;