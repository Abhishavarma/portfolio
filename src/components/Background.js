import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "tsparticles-slim";

const Background = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,          // 🔥 SEND BEHIND EVERYTHING
        pointerEvents: "none" // 🔥 DO NOT BLOCK MOUSE
      }}
      options={{
        fullScreen: { enable: false }, // keep false (we control manually)
        particles: {
          number: { value: 40 },
          size: { value: 2 },
          move: { enable: true, speed: 0.6 },
          links: {
            enable: true,
            color: "#800000",
            opacity: 0.3,
          },
          color: { value: "#800000" },
        },
        background: {
          color: "#000",
        },
      }}
    />
  );
};

export default Background;