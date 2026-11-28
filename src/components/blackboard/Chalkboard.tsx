"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import rough from "roughjs";
import type { RoughCanvas } from "roughjs/bin/canvas";
import {
  BOARD_COLOR,
  CHALK_COLORS,
  ERASER_SIZES,
  STROKE_SIZES,
  applyChalkGrain,
  drawElement,
  elementBounds,
  hitTest,
  isBoardElement,
  randomSeed,
  textFontSize,
  uid,
} from "./elements";
import type { BoardElement, EraserMode, ShapeType, TextElement, Tool } from "./elements";
import { icons } from "./icons";

const STORAGE_KEY = "hk-blackboard-v1";
const HINT_KEY = "hk-blackboard-hint-dismissed";

const TOOLS: { id: Tool; label: string; key: string }[] = [
  { id: "hand", label: "Browse", key: "1" },
  { id: "chalk", label: "Chalk", key: "2" },
  { id: "rect", label: "Rectangle", key: "3" },
  { id: "ellipse", label: "Ellipse", key: "4" },
  { id: "arrow", label: "Arrow", key: "5" },
  { id: "line", label: "Line", key: "6" },
  { id: "text", label: "Text", key: "7" },
  { id: "eraser", label: "Eraser", key: "8" },
];

const LETTER_SHORTCUTS: Record<string, Tool> = {
  h: "hand",
  v: "hand",
  p: "chalk",
  d: "chalk",
  r: "rect",
  o: "ellipse",
  a: "arrow",
  l: "line",
  t: "text",
  e: "eraser",
};

const SHAPE_TOOLS: Tool[] = ["rect", "ellipse", "arrow", "line"];

type EditingText = { id: string; x: number; y: number; value: string; color: string; size: number };

const CHALK_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><circle cx="12" cy="12" r="3" fill="#f1efe6" stroke="#151a17" stroke-width="1.2"/></svg>',
)}") 12 12, crosshair`;

function cursorFor(tool: Tool) {
  if (tool === "chalk") return CHALK_CURSOR;
  if (tool === "text") return "text";
  if (tool === "eraser") return "none";
  return "crosshair";
}

function isTypingTarget(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
}

export function Chalkboard({
  tool,
  onToolChange,
  chalkFont,
}: {
  tool: Tool;
  onToolChange: (tool: Tool) => void;
  chalkFont: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const roughRef = useRef<RoughCanvas | null>(null);
  const elementsRef = useRef<BoardElement[]>([]);
  const pastRef = useRef<BoardElement[][]>([]);
  const futureRef = useRef<BoardElement[][]>([]);
  const draftRef = useRef<BoardElement | null>(null);
  const eraseStartRef = useRef<BoardElement[] | null>(null);
  const pointerRef = useRef<{ x: number; y: number; inside: boolean }>({ x: 0, y: 0, inside: false });
  const frameRef = useRef(0);
  const touchesRef = useRef(new Map<number, { x: number; y: number }>());
  const panningRef = useRef(false);
  const measureCtxRef = useRef<CanvasRenderingContext2D | null>(null);

  const [color, setColor] = useState(CHALK_COLORS[0].value);
  const [size, setSize] = useState(STROKE_SIZES[1]);
  const [eraserMode, setEraserMode] = useState<EraserMode>("rub");
  const [eraserSize, setEraserSize] = useState(ERASER_SIZES[1]);
  const [editing, setEditing] = useState<EditingText | null>(null);
  const [, setHistoryVersion] = useState(0);
  const [confirmClear, setConfirmClear] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const stateRef = useRef({ tool, color, size, eraserMode, eraserSize, editing });
  stateRef.current = { tool, color, size, eraserMode, eraserSize, editing };

  const measureText = useCallback(
    (el: TextElement) => {
      if (!measureCtxRef.current) measureCtxRef.current = document.createElement("canvas").getContext("2d");
      const ctx = measureCtxRef.current!;
      const fontSize = textFontSize(el.size);
      ctx.font = `${fontSize}px ${chalkFont}`;
      const lines = el.text.split("\n");
      const w = Math.max(...lines.map((l) => ctx.measureText(l).width));
      return { w, h: lines.length * fontSize * 1.2 };
    },
    [chalkFont],
  );

  const origin = () => ({ x: window.innerWidth / 2 - window.scrollX, y: -window.scrollY });

  const toWorld = (clientX: number, clientY: number) => {
    const o = origin();
    return { x: clientX - o.x, y: clientY - o.y };
  };

  const draw = useCallback(() => {
    frameRef.current = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (!roughRef.current) roughRef.current = rough.canvas(canvas);
    const rc = roughRef.current;
    const o = origin();

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, o.x * dpr, o.y * dpr);

    const render = { ctx, rc, chalkFont };
    const editingId = stateRef.current.editing?.id;
    const viewMinY = -o.y - 200;
    const viewMaxY = -o.y + h + 200;
    for (const el of elementsRef.current) {
      if (el.id === editingId) continue;
      if (el.type !== "rub") {
        const b = elementBounds(el, measureText);
        if (b.maxY < viewMinY || b.minY > viewMaxY) continue;
      }
      drawElement(render, el);
    }
    if (draftRef.current) drawElement(render, draftRef.current, true);
    applyChalkGrain(ctx, -o.x, -o.y, w, h);

    const { tool: currentTool, eraserSize: es, eraserMode: em } = stateRef.current;
    if (currentTool === "eraser" && pointerRef.current.inside) {
      const p = pointerRef.current;
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, em === "rub" ? es / 2 : 8, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(241, 239, 230, 0.7)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();
    }
  }, [chalkFont, measureText]);

  const requestDraw = useCallback(() => {
    if (!frameRef.current) frameRef.current = requestAnimationFrame(draw);
  }, [draw]);

  const persist = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(elementsRef.current));
    } catch {
      // Storage full or disabled; the board still works for this session.
    }
  }, []);

  const commit = useCallback(
    (next: BoardElement[], previous: BoardElement[] = elementsRef.current) => {
      pastRef.current.push(previous);
      if (pastRef.current.length > 200) pastRef.current.shift();
      futureRef.current = [];
      elementsRef.current = next;
      setHistoryVersion((v) => v + 1);
      persist();
      requestDraw();
    },
    [persist, requestDraw],
  );

  const undo = useCallback(() => {
    const prev = pastRef.current.pop();
    if (!prev) return;
    futureRef.current.push(elementsRef.current);
    elementsRef.current = prev;
    setHistoryVersion((v) => v + 1);
    persist();
    requestDraw();
  }, [persist, requestDraw]);

  const redo = useCallback(() => {
    const next = futureRef.current.pop();
    if (!next) return;
    pastRef.current.push(elementsRef.current);
    elementsRef.current = next;
    setHistoryVersion((v) => v + 1);
    persist();
    requestDraw();
  }, [persist, requestDraw]);

  const commitEditing = useCallback(() => {
    const current = stateRef.current.editing;
    if (!current) return;
    // Clicking the board both blurs the textarea and fires pointerdown; only commit once.
    stateRef.current.editing = null;
    setEditing(null);
    const text = current.value.replace(/\s+$/, "");
    const existing = elementsRef.current.find((el) => el.id === current.id);
    if (!text) {
      if (existing) commit(elementsRef.current.filter((el) => el.id !== current.id));
      else requestDraw();
      return;
    }
    const el: TextElement = {
      id: current.id,
      type: "text",
      x: current.x,
      y: current.y,
      text,
      color: current.color,
      size: current.size,
      seed: 0,
    };
    commit(
      existing
        ? elementsRef.current.map((e) => (e.id === current.id ? el : e))
        : [...elementsRef.current, el],
    );
  }, [commit, requestDraw]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) elementsRef.current = parsed.filter(isBoardElement);
      }
      setShowHint(!localStorage.getItem(HINT_KEY));
    } catch {
      setShowHint(true);
    }
    requestDraw();
    if (document.fonts) document.fonts.ready.then(requestDraw);
  }, [requestDraw]);

  useEffect(() => {
    window.addEventListener("scroll", requestDraw, { passive: true });
    window.addEventListener("resize", requestDraw);
    return () => {
      window.removeEventListener("scroll", requestDraw);
      window.removeEventListener("resize", requestDraw);
    };
  }, [requestDraw]);

  useEffect(() => {
    if (tool !== "text" && stateRef.current.editing) commitEditing();
    if (tool !== "hand" && showHint) {
      setShowHint(false);
      try {
        localStorage.setItem(HINT_KEY, "1");
      } catch {}
    }
    requestDraw();
  }, [tool, showHint, commitEditing, requestDraw]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;
      const mod = e.metaKey || e.ctrlKey;
      const key = e.key.toLowerCase();
      if (mod && key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }
      if (mod && key === "y") {
        e.preventDefault();
        redo();
        return;
      }
      if (mod || e.altKey) return;
      if (key === "escape") {
        onToolChange("hand");
        return;
      }
      const byNumber = TOOLS.find((t) => t.key === key);
      const next = byNumber?.id ?? LETTER_SHORTCUTS[key];
      if (next) onToolChange(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onToolChange, undo, redo]);

  useEffect(() => {
    if (!confirmClear) return;
    const t = setTimeout(() => setConfirmClear(false), 2500);
    return () => clearTimeout(t);
  }, [confirmClear]);

  const eraseAt = (x: number, y: number) => {
    const before = elementsRef.current;
    const after = before.filter((el) => !hitTest(el, x, y, 8, measureText));
    if (after.length !== before.length) {
      elementsRef.current = after;
      requestDraw();
    }
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const s = stateRef.current;
    const p = toWorld(e.clientX, e.clientY);
    const pressure = e.pressure || 0.5;

    if (s.tool === "text") {
      e.preventDefault();
      if (s.editing) {
        commitEditing();
        return;
      }
      const hit = [...elementsRef.current]
        .reverse()
        .find((el): el is TextElement => el.type === "text" && hitTest(el, p.x, p.y, 4, measureText));
      if (hit) {
        setEditing({ id: hit.id, x: hit.x, y: hit.y, value: hit.text, color: hit.color, size: hit.size });
      } else {
        const fontSize = textFontSize(s.size);
        setEditing({ id: uid(), x: p.x, y: p.y - fontSize * 0.6, value: "", color: s.color, size: s.size });
      }
      requestDraw();
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);

    if (e.pointerType === "touch") {
      touchesRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touchesRef.current.size > 1) {
        // A second finger turns the gesture into a scroll, so drop whatever the first finger started.
        panningRef.current = true;
        draftRef.current = null;
        if (eraseStartRef.current) {
          elementsRef.current = eraseStartRef.current;
          eraseStartRef.current = null;
        }
        requestDraw();
        return;
      }
    }
    if (panningRef.current) return;

    const base = { id: uid(), color: s.color, size: s.size, seed: randomSeed() };

    if (s.tool === "chalk") {
      draftRef.current = { ...base, type: "chalk", points: [[p.x, p.y, pressure]], pen: e.pointerType === "pen" };
    } else if (SHAPE_TOOLS.includes(s.tool)) {
      draftRef.current = { ...base, type: s.tool as ShapeType, x1: p.x, y1: p.y, x2: p.x, y2: p.y };
    } else if (s.tool === "eraser") {
      if (s.eraserMode === "rub") {
        draftRef.current = { ...base, size: s.eraserSize, type: "rub", points: [[p.x, p.y, pressure]] };
      } else {
        eraseStartRef.current = elementsRef.current;
        eraseAt(p.x, p.y);
      }
    }
    requestDraw();
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const touches = touchesRef.current;
    if (e.pointerType === "touch" && touches.has(e.pointerId)) {
      if (panningRef.current) {
        const prev = touches.get(e.pointerId)!;
        touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        window.scrollBy((prev.x - e.clientX) / touches.size, (prev.y - e.clientY) / touches.size);
        return;
      }
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (panningRef.current) return;

    const p = toWorld(e.clientX, e.clientY);
    pointerRef.current = { x: p.x, y: p.y, inside: true };
    const draft = draftRef.current;

    if (draft && (draft.type === "chalk" || draft.type === "rub")) {
      const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent];
      const points = [...draft.points];
      for (const ev of events.length ? events : [e.nativeEvent]) {
        const wp = toWorld(ev.clientX, ev.clientY);
        points.push([wp.x, wp.y, ev.pressure || 0.5]);
      }
      draftRef.current = { ...draft, points };
    } else if (draft && draft.type !== "text") {
      let { x, y } = p;
      if (e.shiftKey) {
        const dx = x - draft.x1;
        const dy = y - draft.y1;
        if (draft.type === "rect" || draft.type === "ellipse") {
          const m = Math.max(Math.abs(dx), Math.abs(dy));
          x = draft.x1 + Math.sign(dx || 1) * m;
          y = draft.y1 + Math.sign(dy || 1) * m;
        } else {
          const step = Math.PI / 12;
          const angle = Math.round(Math.atan2(dy, dx) / step) * step;
          const len = Math.hypot(dx, dy);
          x = draft.x1 + Math.cos(angle) * len;
          y = draft.y1 + Math.sin(angle) * len;
        }
      }
      draftRef.current = { ...draft, x2: x, y2: y };
    } else if (eraseStartRef.current) {
      eraseAt(p.x, p.y);
    }
    requestDraw();
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    touchesRef.current.delete(e.pointerId);
    if (panningRef.current) {
      if (touchesRef.current.size === 0) panningRef.current = false;
      return;
    }
    const draft = draftRef.current;
    draftRef.current = null;
    if (draft) {
      const tooSmall =
        draft.type !== "chalk" &&
        draft.type !== "rub" &&
        draft.type !== "text" &&
        Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) < 3;
      if (!tooSmall) commit([...elementsRef.current, draft]);
      else requestDraw();
    }
    if (eraseStartRef.current) {
      const start = eraseStartRef.current;
      eraseStartRef.current = null;
      if (start.length !== elementsRef.current.length) commit(elementsRef.current, start);
    }
  };

  const onPointerLeave = () => {
    pointerRef.current.inside = false;
    requestDraw();
  };

  const clearBoard = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setConfirmClear(false);
    if (elementsRef.current.length) commit([]);
  };

  const exportPng = () => {
    const els = elementsRef.current.filter((el) => el.type !== "rub");
    if (!els.length) return;
    const bounds = els.map((el) => elementBounds(el, measureText));
    const pad = 48;
    const minX = Math.min(...bounds.map((b) => b.minX)) - pad;
    const minY = Math.min(...bounds.map((b) => b.minY)) - pad;
    const maxX = Math.max(...bounds.map((b) => b.maxX)) + pad;
    const maxY = Math.max(...bounds.map((b) => b.maxY)) + pad;
    const scale = 2;
    const w = Math.ceil((maxX - minX) * scale);
    const h = Math.ceil((maxY - minY) * scale);

    const ink = document.createElement("canvas");
    ink.width = w;
    ink.height = h;
    const ictx = ink.getContext("2d")!;
    ictx.setTransform(scale, 0, 0, scale, -minX * scale, -minY * scale);
    const render = { ctx: ictx, rc: rough.canvas(ink), chalkFont };
    elementsRef.current.forEach((el) => drawElement(render, el));
    applyChalkGrain(ictx, minX, minY, maxX - minX, maxY - minY);

    const out = document.createElement("canvas");
    out.width = w;
    out.height = h;
    const octx = out.getContext("2d")!;
    octx.fillStyle = BOARD_COLOR;
    octx.fillRect(0, 0, w, h);
    octx.drawImage(ink, 0, 0);

    const a = document.createElement("a");
    a.download = "blackboard.png";
    a.href = out.toDataURL("image/png");
    a.click();
  };

  const isDrawing = tool !== "hand";
  const showStrokeOptions = tool === "chalk" || tool === "text" || SHAPE_TOOLS.includes(tool);
  const canUndo = pastRef.current.length > 0;
  const canRedo = futureRef.current.length > 0;
  const hasInk = elementsRef.current.length > 0;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="board-canvas"
        data-drawing={isDrawing ? "true" : "false"}
        style={{ cursor: isDrawing ? cursorFor(tool) : undefined }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
        aria-label="Blackboard drawing surface"
      />

      {editing ? (
        <div className="board-text-layer">
          <textarea
            autoFocus
            className="board-text-input"
            value={editing.value}
            spellCheck={false}
            onChange={(e) => setEditing({ ...editing, value: e.target.value })}
            onBlur={commitEditing}
            onKeyDown={(e) => {
              if (e.key === "Escape" || (e.key === "Enter" && (e.metaKey || e.ctrlKey))) {
                e.preventDefault();
                commitEditing();
              }
            }}
            rows={Math.max(1, editing.value.split("\n").length)}
            style={{
              left: editing.x,
              top: editing.y,
              color: editing.color,
              fontFamily: chalkFont,
              fontSize: textFontSize(editing.size),
              width: `${Math.max(4, ...editing.value.split("\n").map((l) => l.length + 2))}ch`,
            }}
          />
        </div>
      ) : null}

      <div className="board-ui">
        {showHint ? (
          <p className="board-hint" style={{ fontFamily: chalkFont }}>
            psst, this whole page is a blackboard. grab some chalk
            <span aria-hidden="true"> ↓</span>
          </p>
        ) : null}

        {showStrokeOptions || tool === "eraser" ? (
          <div className="board-panel board-options" role="toolbar" aria-label="Stroke options">
            {tool === "eraser" ? (
              <>
                <div className="board-segment">
                  {(["rub", "object"] as EraserMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      className="board-chip"
                      data-active={eraserMode === mode}
                      onClick={() => setEraserMode(mode)}
                    >
                      {mode === "rub" ? "rub out" : "whole stroke"}
                    </button>
                  ))}
                </div>
                {eraserMode === "rub" ? (
                  <>
                    <span className="board-divider" />
                    {ERASER_SIZES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className="board-size"
                        data-active={eraserSize === s}
                        onClick={() => setEraserSize(s)}
                        aria-label={`Eraser size ${s}`}
                      >
                        <span style={{ width: 4 + s / 6, height: 4 + s / 6 }} />
                      </button>
                    ))}
                  </>
                ) : null}
              </>
            ) : (
              <>
                {CHALK_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    className="board-swatch"
                    data-active={color === c.value}
                    style={{ background: c.value }}
                    onClick={() => setColor(c.value)}
                    aria-label={`${c.name} chalk`}
                  />
                ))}
                <span className="board-divider" />
                {STROKE_SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="board-size"
                    data-active={size === s}
                    onClick={() => setSize(s)}
                    aria-label={`Stroke size ${s}`}
                  >
                    <span style={{ width: 2 + s * 1.2, height: 2 + s * 1.2 }} />
                  </button>
                ))}
              </>
            )}
          </div>
        ) : null}

        <div className="board-panel board-toolbar" role="toolbar" aria-label="Blackboard tools">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="board-tool"
              data-active={tool === t.id}
              onClick={() => onToolChange(t.id)}
              title={`${t.label} (${t.key})`}
              aria-label={t.label}
              aria-pressed={tool === t.id}
            >
              {icons[t.id]}
              <span className="board-tool-key">{t.key}</span>
            </button>
          ))}
          <span className="board-divider" />
          <button type="button" className="board-tool" onClick={undo} disabled={!canUndo} title="Undo (Ctrl+Z)" aria-label="Undo">
            {icons.undo}
          </button>
          <button type="button" className="board-tool" onClick={redo} disabled={!canRedo} title="Redo (Ctrl+Shift+Z)" aria-label="Redo">
            {icons.redo}
          </button>
          <button
            type="button"
            className="board-tool"
            onClick={exportPng}
            disabled={!hasInk}
            title="Save drawing as PNG"
            aria-label="Save drawing as PNG"
          >
            {icons.download}
          </button>
          <button
            type="button"
            className="board-tool"
            data-danger={confirmClear}
            onClick={clearBoard}
            disabled={!hasInk}
            title={confirmClear ? "Click again to wipe the board" : "Wipe the board"}
            aria-label="Wipe the board"
          >
            {icons.trash}
            {confirmClear ? <span className="board-confirm">wipe?</span> : null}
          </button>
        </div>
      </div>
    </>
  );
}
