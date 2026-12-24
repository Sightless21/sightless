"use client";

import { useState, type MouseEvent } from "react";
import { TUNNEL_NODES } from "@/lib/portfolio-data";
import { ArrowDiag, P5Star } from "./P5Icons";

export function ViewportTunnel() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 14, y: px * 16 });
  }

  return (
    <section className="section-block">
      <div className="tunnel-grid">
        <div className="tunnel-copy reveal">
          <div>
            <span className="p5-tag">
              <P5Star size={12} />
              02 // Spatial Viewport
            </span>
            <h2 className="p5-h2" style={{ color: "var(--ink)" }}>
              Dual perspective in every <span style={{ color: "var(--blue)" }}>frame.</span>
            </h2>
            <p style={{ margin: "16px 0 0", color: "#2d3b59", lineHeight: 1.65 }}>
              Echoing the 8B template&apos;s 3D perspective tunnel and Spline spatial taste:
              move your cursor across the viewport to tilt the Velvet Blue grid room.
              Built purely in CSS 3D for instant load speed and smooth 60fps response.
            </p>
          </div>

          <div>
            <dl className="tunnel-specs">
              <div>
                <dt>Theme</dt>
                <dd>Royal Blue</dd>
              </div>
              <div>
                <dt>Red Pixels</dt>
                <dd>0.00%</dd>
              </div>
              <div>
                <dt>Glass Layers</dt>
                <dd>Nav + Modal</dd>
              </div>
              <div>
                <dt>Engine</dt>
                <dd>CSS 3D</dd>
              </div>
            </dl>
            <div style={{ marginTop: 20 }}>
              <a href="#work" className="p5-btn p5-btn--ink">
                <span className="p5-btn__in">
                  Inspect Projects
                  <ArrowDiag size={15} />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div
          className="tunnel-stage reveal"
          style={{ ["--d" as string]: "100ms" }}
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          role="img"
          aria-label="Interactive 3D blue grid tunnel showcasing core disciplines"
        >
          <div className="tunnel-hud">
            <span>VELVET_ROOM // 3D</span>
            <span>
              TILT {tilt.x.toFixed(1)}° / {tilt.y.toFixed(1)}°
            </span>
          </div>

          <div
            className="tunnel-world"
            style={{
              ["--tx" as string]: `${tilt.x}deg`,
              ["--ty" as string]: `${tilt.y}deg`,
            }}
          >
            <div className="tunnel-wall tunnel-wall--top" />
            <div className="tunnel-wall tunnel-wall--bottom" />
            <div className="tunnel-wall tunnel-wall--left" />
            <div className="tunnel-wall tunnel-wall--right" />

            {TUNNEL_NODES.map((node) => (
              <div
                key={node.label}
                className="tunnel-node"
                style={{
                  ["--nx" as string]: `${node.nx}px`,
                  ["--ny" as string]: `${node.ny}px`,
                  ["--delay" as string]: node.delay,
                  ["--node-color" as string]: node.color,
                  marginLeft: -75,
                  marginTop: -28,
                }}
              >
                <strong>{node.label}</strong>
                <span>{node.meta}</span>
              </div>
            ))}
          </div>

          <div className="tunnel-core">
            <div className="tunnel-core__title">SIGHTLESS</div>
            <div className="tunnel-core__sub">MOVE TO ORBIT</div>
          </div>
        </div>
      </div>
    </section>
  );
}
