"use client";

import { useRef } from "react";
import { useTheme } from "next-themes";
import { DoubleSide, Mesh } from "three";
import { Color, useFrame } from "@react-three/fiber";

import { Theme, ThemeOptions } from "@/app/components/theme/theme-provider";
import Orbiter from "@/app/components/nav/orbiter";

const ThemeColours = {
  [ThemeOptions.Light]: 0x1c1917,
  [ThemeOptions.Dark]: 0xd4d4d8,
} as const satisfies Record<keyof Theme, Color>;

type Link = { href: string, hardLink?: boolean };
interface Props {
  /** Array of link objects to create as orbiting links  */
  links: Array<Link>;
}

const Orbit = ({ links }: Props) => {

  const { resolvedTheme } = useTheme();
  const meshRef = useRef<Mesh>(null!);
  const ringRef = useRef<Mesh>(null!);

  const colour: Color = ThemeColours[resolvedTheme as keyof Theme];
  const bgColour: Color = resolvedTheme === ThemeOptions.Light ? ThemeColours[ThemeOptions.Dark] : ThemeColours[ThemeOptions.Light];

  useFrame((state, delta) => {
    meshRef.current.rotation.y += 0.1 * delta;
    ringRef.current.rotation.x += 0.1 * delta;
  });

  return (
    <mesh ref={meshRef} position-y={10} rotation-x={0.4}>
      <sphereGeometry args={[2]} />
      <meshBasicMaterial color={colour} />
      <mesh ref={ringRef} rotation-x={-Math.PI / 2} rotation-y={Math.PI / 8}>
        <torusGeometry args={[21, 0.1, 256]} />
        <meshBasicMaterial color={colour} side={DoubleSide} transparent opacity={0.25} />
      </mesh>
      {links.map(({ href, hardLink = false }, index) => {
        // Space out orbiters equally
        const theta: number = (index / links.length) * (Math.PI * 2);
        const phi: number = index % 2 ? Math.PI * 0.3 : Math.PI * 0.7;
        return (
          <Orbiter key={href} href={href} hardLink={hardLink} colour={colour} bgColour={bgColour} theta={theta} phi={phi} />
        );
      })}
    </mesh>
  );
};

export default Orbit;