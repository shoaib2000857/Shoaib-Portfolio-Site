"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "rugged" | "smooth";

function objective(x: number, y: number, ruggedness: number) {
  const ridge = Math.exp(-((x + 0.55) ** 2 * 1.9 + (y - 0.22) ** 2 * 2.8));
  const peak = Math.exp(-((x - 0.61) ** 2 * 5 + (y + 0.49) ** 2 * 4));
  const basin = Math.exp(-((x - 0.12) ** 2 * 7 + (y - 0.35) ** 2 * 7));
  const ripples = Math.sin(x * 6 + y * 4) * Math.cos(y * 8 - x * 3);
  return (
    0.65 * ridge +
    0.46 * peak -
    0.3 * basin +
    ruggedness * (0.1 * ripples + 0.027 * Math.sin(x * 19 + y * 15))
  );
}

function paint(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  ruggedness: number,
  tilt: number,
  light: number,
  trace: number
) {
  ctx.clearRect(0, 0, width, height);
  const scale = Math.min(width / 630, height / 365);
  const center = width * 0.5;
  const project = (x: number, y: number) => {
    const z = objective(x, y, ruggedness);
    return [
      center + (x * 181 + y * 89 + tilt * y * 14) * scale,
      height * 0.59 + (y * 63 - x * 34 - z * 133) * scale,
      z,
    ] as const;
  };

  const glow = ctx.createRadialGradient(
    center + light * 55,
    height * 0.41,
    0,
    center,
    height * 0.54,
    width * 0.57
  );
  glow.addColorStop(0, "#354e3e");
  glow.addColorStop(0.62, "#172d27");
  glow.addColorStop(1, "#101e19");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#c6d7b4";
  ctx.globalAlpha = 0.18;
  for (let x = 15; x < width; x += 22) {
    for (let y = 15; y < height; y += 22) ctx.fillRect(x, y, 1, 1);
  }
  ctx.globalAlpha = 1;

  const rows = 41;
  const segments = 85;
  for (let row = 0; row <= rows; row++) {
    const y = -1 + (row / rows) * 2;
    ctx.beginPath();
    let brightness = 0;
    for (let step = 0; step <= segments; step++) {
      const x = -1.12 + (step / segments) * 2.24;
      const [px, py, z] = project(x, y);
      brightness += z;
      if (step === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle =
      row % 5 === 0
        ? "rgba(218,230,178,0.7)"
        : `rgba(161,193,150,${0.34 + (brightness / segments) * 0.35})`;
    ctx.lineWidth = row % 5 === 0 ? 1 : 0.7;
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(168,195,160,0.23)";
  ctx.lineWidth = 0.7;
  for (let col = 0; col <= 22; col++) {
    const x = -1.12 + (col / 22) * 2.24;
    ctx.beginPath();
    for (let step = 0; step <= 55; step++) {
      const [px, py] = project(x, -1 + (step / 55) * 2);
      if (step === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  const path = [
    [-0.91, -0.2],
    [-0.55, -0.1],
    [-0.26, 0.22],
    [0.1, 0.36],
  ] as const;
  ctx.strokeStyle = "#e9de9f";
  ctx.lineWidth = 1.55;
  ctx.beginPath();
  const nodes = path.map(([x, y]) => project(x, y));
  const progress = trace * (nodes.length - 1);
  ctx.moveTo(nodes[0][0], nodes[0][1]);
  for (let index = 1; index < nodes.length && index <= Math.ceil(progress); index++) {
    const [fromX, fromY] = nodes[index - 1];
    const [toX, toY] = nodes[index];
    const fraction = Math.min(1, progress - index + 1);
    ctx.lineTo(fromX + (toX - fromX) * fraction, fromY + (toY - fromY) * fraction);
  }
  ctx.stroke();
  nodes.slice(0, Math.floor(progress) + 1).forEach(([px, py], index) => {
    ctx.beginPath();
    ctx.arc(px, py, index === nodes.length - 1 ? 4.3 : 2.5, 0, Math.PI * 2);
    ctx.fillStyle = "#eee5ae";
    ctx.fill();
  });
}

export function ObjectiveField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("rugged");
  const current = useRef({ ruggedness: 1, tilt: 0, light: 0, trace: 0 });
  const requestPaint = useRef<() => void>(() => {});
  const target = useRef({ ruggedness: 1, tilt: 0, light: 0, trace: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let last = 0;

    function tick(now: number) {
      frame = 0;
      const factor = preference.matches ? 1 : 1 - Math.exp(-Math.max(now - last, 12) / 82);
      last = now;
      let moving = false;
      for (const key of ["ruggedness", "tilt", "light", "trace"] as const) {
        const distance = target.current[key] - current.current[key];
        if (Math.abs(distance) > 0.001) {
          current.current[key] += distance * factor;
          moving = true;
        } else {
          current.current[key] = target.current[key];
        }
      }
      const { ruggedness, tilt, light, trace } = current.current;
      if (ctx && width && height) paint(ctx, width, height, ruggedness, tilt, light, trace);
      if (moving && !preference.matches) frame = requestAnimationFrame(tick);
    }

    function schedule() {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const observer = new ResizeObserver(([entry]) => {
      ({ width, height } = entry.contentRect);
      const density = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      schedule();
    });
    observer.observe(canvas);
    requestPaint.current = schedule;
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      requestPaint.current = () => {};
    };
  }, []);

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    target.current.ruggedness = nextMode === "rugged" ? 1 : 0;
    requestPaint.current();
  }

  return (
    <figure className="objective">
      <div
        className="field-viewport"
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const offset = (event.clientX - bounds.left) / bounds.width - 0.5;
          target.current.tilt = offset;
          target.current.light = offset;
          requestPaint.current();
        }}
        onPointerLeave={() => {
          target.current.tilt = 0;
          target.current.light = 0;
          requestPaint.current();
        }}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${mode} illustrative objective surface with a highlighted sample path`}
        />
        <div className="field-label mono">
          <span /> Optimization landscape
        </div>
        <div className="field-axes mono" aria-hidden="true">
          f(x, y)
        </div>
        <div className="field-coordinate mono" aria-hidden="true">
          x₁ ↗ &nbsp; x₂ ↘
        </div>
      </div>
      <figcaption className="field-caption">
        <span>Illustrative objective surface</span>
        <div className="field-controls" role="group" aria-label="Objective surface">
          <button
            type="button"
            aria-pressed={mode === "rugged"}
            onClick={() => changeMode("rugged")}
          >
            Rugged
          </button>
          <button
            type="button"
            aria-pressed={mode === "smooth"}
            onClick={() => changeMode("smooth")}
          >
            Smooth
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
