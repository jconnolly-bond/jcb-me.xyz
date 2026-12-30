"use client";

import { Color } from "@react-three/fiber";
import { Vector3 } from "three";
import { Billboard, Text } from "@react-three/drei";

interface Props {
  /** Position of billboard */
  position?: Vector3;
  /** Text to display on billboard */
  label?: string;
  /** Text colour */
  colour?: Color,
  /** Text outline colour */
  outlineColour?: Color,
}

const TextBillboard = ({ position = new Vector3(), label = "", colour = 0xffffff, outlineColour = 0x000000 }: Props) => (
  <Billboard position={position} follow lockX={false} lockY={false} lockZ={false}>
    <Text
      font={"/fonts/Roboto-Regular.ttf"}
      anchorY="bottom"
      color={colour}
      outlineColor={outlineColour}
      outlineWidth={0.1}
      fontSize={4}
    >
      {label}
    </Text>
  </Billboard>
);

export default TextBillboard;