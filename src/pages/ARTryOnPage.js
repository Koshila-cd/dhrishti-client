// src/pages/ARTryOnPage.js
import React, { useRef, useState, useEffect, useCallback } from "react";
import { Camera, CameraOff, RotateCcw, ShoppingBag } from "lucide-react";
import { frames, colorMap } from "../data/products";
import { useNavigate } from "react-router-dom";
import "./ARTryOnPage.css";

// Simple face detection using canvas + heuristics
// For production: use MediaPipe Face Mesh or TensorFlow.js

function drawFrameOnCanvas(ctx, shape, color, faceBox, canvasW, canvasH) {
  const { x, y, w, h } = faceBox;

  // Position glasses on the eye region (~upper 40% of face)
  const eyeY = y + h * 0.3;
  const eyeW = w * 1.05;
  const eyeH = eyeW * 0.45;
  const eyeX = x + (w - eyeW) / 2;

  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, eyeW / 60);
  ctx.fillStyle = color + "18";
  ctx.lineCap = "round";

  const lW = eyeW * 0.43;  // single lens width
  const lH = eyeH;
  const lY = eyeY;
  const gap = eyeW * 0.14;  // bridge gap
  const lLX = eyeX;
  const lRX = eyeX + lW + gap;
  const cx = eyeX + lW;  // bridge center x
  const bridgeY = lY + lH * 0.5;

  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 8;

  if (shape === "round") {
    // Left
    ctx.beginPath();
    ctx.ellipse(lLX + lW / 2, lY + lH / 2, lW / 2, lH / 2, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Right
    ctx.beginPath();
    ctx.ellipse(lRX + lW / 2, lY + lH / 2, lW / 2, lH / 2, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else if (shape === "aviator") {
    const drawTeardrop = (lx, lw, lh, ly) => {
      ctx.beginPath();
      ctx.moveTo(lx + lw * 0.1, ly);
      ctx.bezierCurveTo(lx + lw * 0.1, ly - lh * 0.4, lx + lw * 0.9, ly - lh * 0.4, lx + lw * 0.9, ly);
      ctx.bezierCurveTo(lx + lw * 0.9, ly + lh * 0.8, lx + lw * 0.5, ly + lh, lx + lw * 0.5, ly + lh);
      ctx.bezierCurveTo(lx + lw * 0.5, ly + lh, lx + lw * 0.1, ly + lh * 0.8, lx + lw * 0.1, ly);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    };
    drawTeardrop(lLX, lW, lH * 1.15, lY - lH * 0.1);
    drawTeardrop(lRX, lW, lH * 1.15, lY - lH * 0.1);
  } else if (shape === "cat-eye") {
    const drawCatEye = (lx, lw, lh, ly, flip = false) => {
      const uptilt = lh * 0.3;
      ctx.beginPath();
      if (!flip) {
        ctx.moveTo(lx, ly + uptilt);
        ctx.bezierCurveTo(lx, ly - lh * 0.3, lx + lw * 0.5, ly - lh * 0.5, lx + lw, ly - uptilt * 0.5);
        ctx.bezierCurveTo(lx + lw * 0.9, ly + lh * 0.8, lx + lw * 0.4, ly + lh, lx, ly + uptilt);
      } else {
        ctx.moveTo(lx + lw, ly + uptilt);
        ctx.bezierCurveTo(lx + lw, ly - lh * 0.3, lx + lw * 0.5, ly - lh * 0.5, lx, ly - uptilt * 0.5);
        ctx.bezierCurveTo(lx + lw * 0.1, ly + lh * 0.8, lx + lw * 0.6, ly + lh, lx + lw, ly + uptilt);
      }
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    };
    drawCatEye(lLX, lW, lH, lY, false);
    drawCatEye(lRX, lW, lH, lY, true);
  } else if (shape === "rimless") {
    ctx.setLineDash([4, 3]);
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.ellipse(lLX + lW / 2, lY + lH / 2, lW / 2, lH / 2, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(lRX + lW / 2, lY + lH / 2, lW / 2, lH / 2, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  } else {
    // Default: square/rectangle
    const r = eyeH * 0.15;
    const roundRect = (rx, ry, rw, rh) => {
      ctx.beginPath();
      ctx.moveTo(rx + r, ry);
      ctx.lineTo(rx + rw - r, ry);
      ctx.arcTo(rx + rw, ry, rx + rw, ry + r, r);
      ctx.lineTo(rx + rw, ry + rh - r);
      ctx.arcTo(rx + rw, ry + rh, rx + rw - r, ry + rh, r);
      ctx.lineTo(rx + r, ry + rh);
      ctx.arcTo(rx, ry + rh, rx, ry + rh - r, r);
      ctx.lineTo(rx, ry + r);
      ctx.arcTo(rx, ry, rx + r, ry, r);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    };
    roundRect(lLX, lY, lW, lH);
    roundRect(lRX, lY, lW, lH);
  }

  // Bridge
  ctx.globalAlpha = 1;
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(cx, bridgeY - lH * 0.1);
  ctx.bezierCurveTo(cx + gap * 0.3, bridgeY - lH * 0.2, cx + gap * 0.7, bridgeY - lH * 0.2, cx + gap, bridgeY - lH * 0.1);
  ctx.stroke();

  // Temples (arms)
  const armY = lY + lH * 0.25;
  ctx.beginPath();
  ctx.moveTo(lLX, armY);
  ctx.lineTo(lLX - eyeW * 0.22, armY - lH * 0.05);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(lRX + lW, armY);
  ctx.lineTo(lRX + lW + eyeW * 0.22, armY - lH * 0.05);
  ctx.stroke();

  ctx.restore();
}

export default function ARTryOnPage() {
  const videoRef = useRef();
  const canvasRef = useRef();
  const overlayRef = useRef();
  const animRef = useRef();
  const navigate = useNavigate();

  const [cameraOn, setCameraOn] = useState(false);
  const [stream, setStream] = useState(null);
  const [selectedFrame, setSelectedFrame] = useState(frames[0]);
  const [selectedColor, setSelectedColor] = useState(frames[0].colors[0]);
  const [facePos, setFacePos] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [manualOffset, setManualOffset] = useState({ x: 0, y: 0 });
  const [frameScale, setFrameScale] = useState(1);
  const [error, setError] = useState(null);

  const startCamera = async () => {
    setError(null);
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" }
      });
      setStream(s);
      videoRef.current.srcObject = s;
      videoRef.current.play();
      setCameraOn(true);
    } catch (err) {
      setError("Camera access denied. Please allow camera in your browser settings.");
    }
  };

  const stopCamera = () => {
    if (stream) { stream.getTracks().forEach((t) => t.stop()); setStream(null); }
    setCameraOn(false);
    setFacePos(null);
    cancelAnimationFrame(animRef.current);
  };

  // Simple center-face heuristic — in production replace with MediaPipe
  const getDefaultFaceBox = useCallback((cw, ch) => {
    return {
      x: cw * 0.28 + manualOffset.x,
      y: ch * 0.15 + manualOffset.y,
      w: cw * 0.44,
      h: ch * 0.65,
    };
  }, [manualOffset]);

  // Draw loop
  useEffect(() => {
    if (!cameraOn) return;
    const draw = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || video.readyState < 2) { animRef.current = requestAnimationFrame(draw); return; }
      const ctx = canvas.getContext("2d");
      canvas.width = video.videoWidth || 1280;
      canvas.height = video.videoHeight || 720;

      // Mirror flip
      ctx.save();
      ctx.scale(-1, 1);
      ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
      ctx.restore();

      // Draw frame overlay
      const faceBox = getDefaultFaceBox(canvas.width, canvas.height);
      const scaledBox = {
        x: faceBox.x,
        y: faceBox.y,
        w: faceBox.w * frameScale,
        h: faceBox.h * frameScale,
      };

      drawFrameOnCanvas(
        ctx,
        selectedFrame.arShape,
        colorMap[selectedColor] || "#D4AF37",
        scaledBox,
        canvas.width,
        canvas.height
      );

      animRef.current = requestAnimationFrame(draw);
    };
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [cameraOn, selectedFrame, selectedColor, manualOffset, frameScale, getDefaultFaceBox]);

  // Drag to reposition
  const handleCanvasDrag = (e) => {
    if (!dragging) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = (canvasRef.current.width || 1280) / rect.width;
    const scaleY = (canvasRef.current.height || 720) / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    setManualOffset({
      x: (clientX - rect.width / 2) * scaleX * 0.5,
      y: (clientY - rect.height * 0.4) * scaleY * 0.5,
    });
  };

  return (
    <main className="page ar-page">
      <div className="ar-layout">
        {/* LEFT — Camera */}
        <div className="ar-viewport">
          <div className="ar-label-top">
            <span className="tag">AR Try-On</span>
            <span style={{ fontSize: "0.72rem", color: "var(--muted)", marginLeft: "0.5rem" }}>
              {cameraOn ? "Drag to reposition frames" : "Enable camera to begin"}
            </span>
          </div>

          {!cameraOn ? (
            <div className="ar-placeholder">
              <div className="ar-placeholder-icon">
                <Camera size={48} color="var(--gold)" />
              </div>
              <h2 className="display-heading" style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
                Virtual Try-On
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBottom: "2rem", maxWidth: 340, textAlign: "center" }}>
                See exactly how any frame looks on your face in real-time. Sri Lanka's first virtual eyewear try-on.
              </p>
              {error && <p style={{ color: "#c0503a", fontSize: "0.82rem", marginBottom: "1rem" }}>{error}</p>}
              <button className="btn-primary" onClick={startCamera} style={{ fontSize: "0.9rem", padding: "0.9rem 2.5rem" }}>
                <Camera size={18} /> Enable Camera
              </button>
              <p style={{ color: "var(--muted)", fontSize: "0.7rem", marginTop: "1rem" }}>
                Your camera feed is processed locally. Nothing is recorded or uploaded.
              </p>
            </div>
          ) : (
            <div
              className="ar-canvas-wrap"
              onMouseMove={handleCanvasDrag}
              onMouseDown={() => setDragging(true)}
              onMouseUp={() => setDragging(false)}
              onTouchMove={handleCanvasDrag}
              onTouchStart={() => setDragging(true)}
              onTouchEnd={() => setDragging(false)}
            >
              <video ref={videoRef} style={{ display: "none" }} playsInline muted />
              <canvas ref={canvasRef} className="ar-canvas" />

              <div className="ar-controls-overlay">
                <div className="ar-scale-ctrl">
                  <button onClick={() => setFrameScale(s => Math.min(s + 0.05, 1.5))}>+</button>
                  <span style={{ fontSize: "0.7rem", color: "var(--muted)" }}>Size</span>
                  <button onClick={() => setFrameScale(s => Math.max(s - 0.05, 0.5))}>−</button>
                </div>
                <button className="ar-stop-btn" onClick={stopCamera} title="Stop Camera">
                  <CameraOff size={16} />
                </button>
                <button className="ar-reset-btn" onClick={() => { setManualOffset({ x: 0, y: 0 }); setFrameScale(1); }} title="Reset position">
                  <RotateCcw size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — Frame selector */}
        <div className="ar-sidebar">
          <h2 className="display-heading" style={{ fontSize: "1.6rem", marginBottom: "0.4rem" }}>
            Try a Frame
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "0.82rem", marginBottom: "1.5rem" }}>
            Select any frame below to see it on your face
          </p>

          {/* Frame list */}
          <div className="ar-frame-list">
            {frames.map((f) => (
              <div
                key={f.id}
                className={`ar-frame-item ${selectedFrame.id === f.id ? "active" : ""}`}
                onClick={() => { setSelectedFrame(f); setSelectedColor(f.colors[0]); }}
              >
                <div className="ar-frame-thumb">
                  <svg viewBox="0 0 120 55" width="80" height="40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {f.arShape === "round" && (
                      <>
                        <circle cx="35" cy="28" r="20" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="2" fill="none"/>
                        <circle cx="85" cy="28" r="20" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="2" fill="none"/>
                        <path d="M55 26 C60 22 65 22 65 26" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="1.5" fill="none"/>
                      </>
                    )}
                    {(f.arShape === "square" || f.arShape === "sport") && (
                      <>
                        <rect x="8" y="12" width="42" height="30" rx="4" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="2" fill="none"/>
                        <rect x="70" y="12" width="42" height="30" rx="4" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="2" fill="none"/>
                        <path d="M50 26 C55 22 65 22 70 26" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="1.5" fill="none"/>
                      </>
                    )}
                    {f.arShape === "aviator" && (
                      <>
                        <path d="M8 18 C8 8 22 4 34 8 C46 12 50 22 48 34 C46 44 34 48 22 44 C10 40 8 28 8 18Z" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="2" fill="none"/>
                        <path d="M112 18 C112 8 98 4 86 8 C74 12 70 22 72 34 C74 44 86 48 98 44 C110 40 112 28 112 18Z" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="2" fill="none"/>
                        <path d="M50 22 C55 18 65 18 70 22" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="1.5" fill="none"/>
                      </>
                    )}
                    {f.arShape === "cat-eye" && (
                      <>
                        <path d="M8 32 C6 20 14 8 28 6 C38 4 46 14 50 28 C46 38 30 44 18 40 C10 37 8 34 8 32Z" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="2" fill="none"/>
                        <path d="M112 32 C114 20 106 8 92 6 C82 4 74 14 70 28 C74 38 90 44 102 40 C110 37 112 34 112 32Z" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="2" fill="none"/>
                        <path d="M50 26 C55 22 65 22 70 26" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="1.5" fill="none"/>
                      </>
                    )}
                    {f.arShape === "rimless" && (
                      <>
                        <ellipse cx="35" cy="28" rx="22" ry="16" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="1" strokeDasharray="3 2" fill="none"/>
                        <ellipse cx="85" cy="28" rx="22" ry="16" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="1" strokeDasharray="3 2" fill="none"/>
                        <path d="M57 26 C60 22 64 22 63 26" stroke={colorMap[selectedFrame.id === f.id ? selectedColor : f.colors[0]] || "#888"} strokeWidth="1.5" fill="none"/>
                      </>
                    )}
                  </svg>
                </div>
                <div className="ar-frame-info">
                  <p className="ar-frame-name">{f.name}</p>
                  <p className="ar-frame-price">Rs. {f.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Color picker */}
          <div className="ar-color-row">
            <p className="filter-label" style={{ marginBottom: "0.6rem" }}>Color</p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {selectedFrame.colors.map((c) => (
                <button
                  key={c}
                  style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: colorMap[c] || c,
                    border: selectedColor === c ? "2px solid var(--gold)" : "2px solid transparent",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                    transform: selectedColor === c ? "scale(1.2)" : "scale(1)",
                    transition: "all 0.18s"
                  }}
                  onClick={() => setSelectedColor(c)}
                />
              ))}
            </div>
          </div>

          {/* CTA */}
          <button
            className="btn-primary"
            style={{ width: "100%", justifyContent: "center", marginTop: "1.5rem", padding: "0.9rem" }}
            onClick={() => navigate(`/product/${selectedFrame.id}`)}
          >
            <ShoppingBag size={16} /> Buy This Frame
          </button>
          <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "0.72rem", marginTop: "0.75rem" }}>
            {selectedFrame.material} · {selectedFrame.lensWidth}mm lens width
          </p>
        </div>
      </div>
    </main>
  );
}
