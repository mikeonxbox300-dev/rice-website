import { useEffect, useRef } from "react";

// Animated code-rain background: black & white katakana/code chars falling
export default function CodeRain() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const charset =
      "01{}[]()<>=+-*/!?#&;:.,$_const let var function return import export from await async if else for while class new null true false void => // <html><body>";
    const chars = charset.split("");
    const fontSize = 14;
    let columns = Math.floor(width / fontSize);
    let drops = new Array(columns).fill(1).map(() => Math.random() * -100);

    const draw = () => {
      // Trail effect — semi-transparent black overlay
      ctx.fillStyle = "rgba(10, 10, 10, 0.08)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Vary brightness for depth — keep monochrome
        const r = Math.random();
        if (r > 0.985) ctx.fillStyle = "#ffffff";
        else if (r > 0.7) ctx.fillStyle = "#cfcfcf";
        else ctx.fillStyle = "#5a5a5a";

        ctx.fillText(ch, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 55);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
      drops = new Array(columns).fill(1).map(() => Math.random() * -100);
    };
    window.addEventListener("resize", onResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="code-rain" data-testid="code-rain-canvas" />;
}
