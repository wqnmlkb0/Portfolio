import { useRef } from "react";
import "./SpecularButton.css";

export default function SpecularButton({
  children,
  className = "",
  radius = 16,
  lineColor = "#ffffff",
  baseColor = "rgba(255, 255, 255, 0.22)",
  intensity = 0.9,
  tint = "rgba(255, 255, 255, 0.03)",
  onClick,
  type = "button",
  ...props
}) {
  const buttonRef = useRef(null);

  function handlePointerMove(event) {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    button.style.setProperty("--sb-x", `${x}%`);
    button.style.setProperty("--sb-y", `${y}%`);
  }

  function handlePointerLeave() {
    const button = buttonRef.current;
    if (!button) return;

    button.style.setProperty("--sb-x", "50%");
    button.style.setProperty("--sb-y", "0%");
  }

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`specular-button ${className}`.trim()}
      style={{
        "--sb-radius": `${radius}px`,
        "--sb-line-color": lineColor,
        "--sb-base-color": baseColor,
        "--sb-intensity": intensity,
        "--sb-tint": tint,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
