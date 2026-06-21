"use client";
import { useRef } from "react";
import ScrollyCanvas from "./ScrollyCanvas";
import SceneOverlay from "./SceneOverlay";
import { SceneSequence } from "@/lib/scenes";

export default function SequenceScene({ scene }: { scene: SceneSequence }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={wrapRef} style={{ height: "500vh", position: "relative" }}>
      <ScrollyCanvas scene={scene} wrapRef={wrapRef} />
      {scene.overlays && scene.overlays.length > 0 && (
        <SceneOverlay overlays={scene.overlays} wrapRef={wrapRef} />
      )}
    </div>
  );
}
