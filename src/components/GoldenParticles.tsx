import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  fadeSpeed: number;
  fadingIn: boolean;
  maxOpacity: number;
}

export default function GoldenParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 100;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize particles
    const createParticle = (initRandomY = false): Particle => {
      const maxOpacity = 0.2 + Math.random() * 0.55;
      return {
        x: Math.random() * canvas.width,
        y: initRandomY ? Math.random() * canvas.height : canvas.height + 10,
        size: 0.6 + Math.random() * 1.4, // tiny dust size
        speedX: (Math.random() - 0.5) * 0.15, // slow drifting
        speedY: -(0.08 + Math.random() * 0.18), // rising slowly
        opacity: Math.random() * 0.1, // start low
        fadeSpeed: 0.002 + Math.random() * 0.005, // very slow blinking
        fadingIn: true,
        maxOpacity,
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(true));
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle dark gradient background overlay for extra rich depth
      const bgGrad = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.1,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.8
      );
      bgGrad.addColorStop(0, "rgba(26, 15, 10, 0.4)");
      bgGrad.addColorStop(1, "rgba(13, 7, 3, 0.95)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move
        p.x += p.speedX;
        p.y += p.speedY;

        // Blinking logic (twinkling)
        if (p.fadingIn) {
          p.opacity += p.fadeSpeed;
          if (p.opacity >= p.maxOpacity) {
            p.fadingIn = false;
          }
        } else {
          p.opacity -= p.fadeSpeed;
          if (p.opacity <= 0.05) {
            // Respawn at bottom or randomly
            particles[i] = createParticle(false);
            continue;
          }
        }

        // Keep inside screen horizontally
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        // If drifted past the top of the screen, respawn at bottom
        if (p.y < -10) {
          particles[i] = createParticle(false);
          continue;
        }

        // Draw particle
        ctx.beginPath();
        // Create a small radial glow for larger particles
        if (p.size > 1.2) {
          const glow = ctx.createRadialGradient(
            p.x, p.y, 0,
            p.x, p.y, p.size * 2
          );
          glow.addColorStop(0, `rgba(246, 226, 185, ${p.opacity})`);
          glow.addColorStop(0.4, `rgba(223, 186, 115, ${p.opacity * 0.6})`);
          glow.addColorStop(1, `rgba(142, 112, 55, 0)`);
          ctx.fillStyle = glow;
          ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = `rgba(223, 186, 115, ${p.opacity})`;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
      id="particles-canvas"
    />
  );
}
