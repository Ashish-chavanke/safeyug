import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesBg = () => {
  const particlesInit = useCallback(async (engine) => {
    try {
      await loadFull(engine);
    } catch (err) {
      console.log(err);
    }
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: false }, // ✅ IMPORTANT FIX
        background: {
          color: "#000000",
        },
        particles: {
          number: { value: 60 },
          color: { value: "#22c55e" },
          links: {
            enable: true,
            color: "#22c55e",
            distance: 120,
            opacity: 0.4,
          },
          move: {
            enable: true,
            speed: 1.5,
          },
          size: {
            value: 3,
          },
        },
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
            onClick: {
              enable: true,
              mode: "push",
            },
          },
          modes: {
            grab: {
              distance: 140,
              links: {
                opacity: 1,
              },
            },
            push: {
              quantity: 4,
            },
          },
        },
      }}
      className="fixed top-0 left-0 w-full h-full -z-10" // ✅ IMPORTANT FIX
    />
  );
};

export default ParticlesBg;