"use client";

import AuraRing from "@/components/glow";
import { useMediaQuery } from "@/lib/use-media-query";

export default function HomeAuraRing() {
  const { isMobile } = useMediaQuery();

  return (
    <AuraRing
      speed={1}
      frequency={10}
      intensity={360}
      theme="ocean"
      shape="circle"
      scale={isMobile ? 0.45 : 0.8}
      offsetX={0}
      offsetY={0}
      transparent={false}
      backgroundColor="#000000"
    />
  );
}
