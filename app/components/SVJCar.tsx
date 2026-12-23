"use client";

import { useRef } from "react";

export default function SVJCar() {
  const stage = useRef<HTMLDivElement>(null);

  function moveCar(event: React.PointerEvent<HTMLDivElement>) {
    if (!stage.current || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    stage.current.style.setProperty("--car-rotate-y", `${x * 13}deg`);
    stage.current.style.setProperty("--car-rotate-x", `${-y * 7}deg`);
    stage.current.style.setProperty("--car-shift-x", `${x * 13}px`);
    stage.current.style.setProperty("--car-shift-y", `${y * 9}px`);
  }

  function resetCar() {
    if (!stage.current) return;
    stage.current.style.setProperty("--car-rotate-y", "0deg");
    stage.current.style.setProperty("--car-rotate-x", "0deg");
    stage.current.style.setProperty("--car-shift-x", "0px");
    stage.current.style.setProperty("--car-shift-y", "0px");
  }

  return (
    <div className="svj-interaction-zone" onPointerMove={moveCar} onPointerLeave={resetCar}>
      <div className="svj-car-stage" ref={stage}>
        <img className="svj-car-object" src="/ttg-svj-hero.jpg" alt="Black Lamborghini Aventador SVJ-style collector car with Top Tiny Garage branding" draggable={false} />
      </div>
      <span className="svj-cursor-hint">MOVE YOUR CURSOR TO INTERACT</span>
    </div>
  );
}
