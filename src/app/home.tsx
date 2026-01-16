"use client";

import renderComponents from "@/lib/renderComponents";
import type { Component } from "@/types";

interface Home_MainProps {
  blocks: Component[];
}

export default function Home_Main({ blocks }: Home_MainProps) {
  return (
    <div>
      {renderComponents(blocks)}
    </div>
  );
}
