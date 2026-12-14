"use client"

import * as React from "react"
import { useEffect, useRef, useState } from "react"

/**
 * Edge Blur Marquee Hero by Cycloto (https://cycloto.com)
 * Extended with Canvas2D editorial card rendering inside the WebGL texture atlas,
 * live category highlight/dimming, inverse-shader click hit-testing, and row glide.
 *
 * A full-screen hero with up to three endless rows of cards drifting sideways,
 * each in its own direction. The middle stays crisp; toward the edges the rows
 * curve into a tunnel and melt like liquid: cards flare taller, smear outward,
 * blur and split into rainbow streaks.
 */

export interface EdgeBlurMarqueeImage {
  id?: string
  src: string
  alt?: string
  /** Editorial press-pass fields rendered directly into the WebGL texture atlas */
  badge?: string
  venue?: string
  role?: string
  title?: string
  accent?: string
  dimmed?: boolean
  active?: boolean
}

export interface EdgeBlurMarqueeHeroProps {
  /** One list of images, spread across the rows (each row starts at a different picture). */
  images?: EdgeBlurMarqueeImage[]
  /** Or one list per row (up to 3). Empty rows reuse the first list. Wins over `images`. */
  rowImages?: EdgeBlurMarqueeImage[][]
  /** Locale for typography painted into the WebGL texture atlas. */
  locale?: "en" | "ar"
  /** Color theme synced with site Light (Alabaster) / Dark (Obsidian) tokens. */
  theme?: "light" | "dark"
  /** Number of rows, 1–3. */
  rows?: number
  /** Direction per row. Default: middle row moves against the other two. */
  directions?: Array<"ltr" | "rtl">
  /** Repeat the rows above and below to fill very tall screens. */
  repeatRows?: boolean
  /** Drift speed in px per second (0 = still). */
  speed?: number
  /** Drag or swipe the rows (flick to throw them). */
  draggable?: boolean
  /** A drag moves the row under the pointer, or all rows together. */
  dragMode?: "row" | "all"
  /** Slow the rows to a stop while the pointer is over the hero. */
  hoverPause?: boolean

  /** Card size in px (desktop). */
  cardWidth?: number
  cardHeight?: number
  /** Card size in px when the hero is under 810px wide. */
  phoneCardWidth?: number
  phoneCardHeight?: number
  /** Space between cards in a row, and between rows, in px. */
  cardGap?: number
  rowGap?: number
  /** Card corner radius in px. */
  radius?: number

  /** Width of the clear middle, in % of half the width (0–95). */
  sharp?: number
  /** How much the rows bend into a tunnel at the sides, in %. */
  curve?: number
  /** How far the edge cards sink back, in %. */
  depth?: number
  /** Blur near the edges in px. */
  blur?: number
  /** How much edge cards flare taller, in %. */
  stretch?: number
  /** How far edge cards melt outward, in %. */
  smear?: number
  /** Rainbow colour split in the smear, in %. */
  rainbow?: number
  /** Gentle ripple in the melted edges, in % (0 = still). */
  wobble?: number
  /** Fade at the left/right sides and at the top/bottom, in %. */
  sideFade?: number
  edgeFade?: number

  /** Soft blurred panel behind the text so it stays readable. */
  backdrop?: boolean
  backdropShape?: "rect" | "oval"
  /** Panel size in % of the hero. */
  backdropWidth?: number
  backdropHeight?: number
  /** How soft the panel edges are, in % (0–50). */
  backdropSoftness?: number
  /** Panel opacity in % and backdrop blur in px. */
  backdropOpacity?: number
  backdropBlur?: number

  headline?: string
  /** Tag for the headline: h1 for a page hero, h2 inside a page. */
  headlineAs?: "h1" | "h2" | "p"
  subheadline?: string
  /** Leave empty to hide the button. */
  buttonText?: string
  buttonHref?: string
  buttonNewTab?: boolean
  /** Max width of the text block in px. */
  contentWidth?: number
  /** Headline size on screens under 810px, in % of the desktop size. */
  phoneTextScale?: number
  /** Replace the headline, subheadline and button with your own content. */
  children?: React.ReactNode
  /** Optional floating overlays docked at the top and bottom of the stage. */
  topOverlay?: React.ReactNode
  bottomOverlay?: React.ReactNode

  /** Interactive hit-testing callbacks mapped inversely from the curved WebGL shader. */
  onCardClick?: (item: EdgeBlurMarqueeImage, row: number, index: number) => void
  onCardHover?: (item: EdgeBlurMarqueeImage | null) => void
  /** Gently glides the row containing this card ID so it swings into crisp focus. */
  focusCardId?: string | null

  /** Colours. Any CSS colour, e.g. "#FFFFFF", "rgb(...)" or "var(--background)". */
  background?: string
  /** Colour of the soft panel behind the text. Defaults to `background`. */
  backdropColor?: string
  headlineColor?: string
  subheadlineColor?: string
  buttonColor?: string
  buttonTextColor?: string

  className?: string
  style?: React.CSSProperties
}

// ---------- small helpers ----------

function mod(n: number, m: number) {
  return ((n % m) + m) % m
}

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v))
}

function rotate<T>(list: T[], by: number) {
  if (!list.length) return list
  const k = mod(by, list.length)
  return list.slice(k).concat(list.slice(0, k))
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])
  return reduced
}

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return inView
}

const warned = new Set<string>()
function warnOnce(key: string, msg: string) {
  if (warned.has(key)) return
  warned.add(key)
  console.warn("[EdgeBlurMarqueeHero] " + msg)
}

// ---------- WebGL ----------

const VERT = "attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }"

const FRAG = `
precision highp float;
uniform vec2 uRes; uniform vec2 uCard; uniform vec2 uGrid;
uniform vec4 uPos; uniform vec4 uCnt; uniform vec4 uOff;
uniform float uRows; uniform float uPitch; uniform float uStep; uniform float uRadius;
uniform float uBlur; uniform float uStretch; uniform float uSmear; uniform float uRainbow;
uniform float uFade; uniform float uFadeY; uniform float uTime; uniform float uWobble;
uniform float uEdge; uniform float uStart; uniform float uDepth; uniform float uCurve; uniform float uRepeat;
uniform sampler2D uTex;
float pick(vec4 v, float r) { return r < 0.5 ? v.x : (r < 1.5 ? v.y : (r < 2.5 ? v.z : v.w)); }
float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
vec4 card(vec2 q) {
  vec2 c = uRes * 0.5;
  float dy = q.y - c.y;
  float rr = floor(dy / uPitch + uRows * 0.5);
  if (uRepeat < 0.5 && (rr < 0.0 || rr > uRows - 1.0)) return vec4(0.0);
  float rc = (rr - (uRows - 1.0) * 0.5) * uPitch;
  float r = rr - uRows * floor((rr + 0.5) / uRows);
  float f = (q.x - c.x) / uStep + pick(uPos, r);
  float s = floor(f + 0.5);
  vec2 l = vec2((f - s) * uStep, dy - rc);
  float a = clamp(0.5 - box(l, uCard * 0.5, uRadius), 0.0, 1.0);
  if (a <= 0.0) return vec4(0.0);
  float cnt = max(pick(uCnt, r), 1.0);
  float idx = floor(mod(s + 0.5, cnt)) + pick(uOff, r);
  float col = floor(mod(idx + 0.5, uGrid.x));
  float row = floor((idx + 0.5) / uGrid.x);
  vec2 uv = clamp(l / uCard + 0.5, 0.002, 0.998);
  vec3 rgb = texture2D(uTex, (vec2(col, row) + uv) / uGrid).rgb;
  return vec4(rgb * a, a);
}
vec2 warp(vec2 d, float k, float e) {
  float e2 = e * e;
  float ny = min(abs(d.y) / max(1.0, uRes.y * 0.5), 1.2);
  float z = 1.0 + uDepth * e2 * k;
  float sy = d.y / (z * (1.0 + uStretch * e2 * k * (0.55 + 0.45 * ny)));
  float sx = d.x * (1.0 - uSmear * e2 * k * 0.35) / z;
  sx += uWobble * e * uCard.x * 0.05 * sin(d.y * 6.0 / uCard.y + uTime * 1.3);
  sy += uWobble * e * uCard.y * 0.03 * sin(d.x * 4.0 / uCard.x - uTime * 1.1);
  return uRes * 0.5 + vec2(sx, sy);
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 d0 = p - uRes * 0.5;
  float xn = d0.x / uEdge;
  vec2 d = vec2(d0.x, d0.y / (1.0 + uCurve * xn * xn));
  float e = smoothstep(uStart, 1.1, abs(d.x) / uEdge);
  vec4 col;
  if (e < 0.003) {
    col = card(uRes * 0.5 + d);
  } else {
    vec3 acc = vec3(0.0); vec3 ws = vec3(0.0); float aSum = 0.0;
    float dir = d.x < 0.0 ? -1.0 : 1.0;
    for (int i = 0; i < 12; i++) {
      float t = float(i) / 11.0;
      float k = 1.0 + (t - 0.5) * uRainbow * 0.9;
      vec2 j = vec2((t - 0.5) * uBlur * e * 2.0 * dir, (fract(t * 7.13) - 0.5) * uBlur * e * 0.7);
      vec4 sm = card(warp(d + j, k, e));
      vec3 w = vec3(1.0 - smoothstep(0.0, 0.55, t), 1.0 - abs(t - 0.5) * 1.8, smoothstep(0.45, 1.0, t));
      w = mix(vec3(1.0), max(w, 0.0), clamp(uRainbow, 0.0, 1.0));
      acc += sm.rgb * w; ws += w; aSum += sm.a;
    }
    col = vec4(acc / max(ws, vec3(0.0001)), aSum / 12.0);
  }
  float fx = p.x / uRes.x;
  float fy = p.y / uRes.y;
  float fd = max(uFade, 0.0001);
  float fe = max(uFadeY, 0.0001);
  col *= smoothstep(0.0, fd, fx) * smoothstep(0.0, fd, 1.0 - fx);
  col *= smoothstep(0.0, fe, fy) * smoothstep(0.0, fe, 1.0 - fy);
  gl_FragColor = col;
}
`

const UNIFORMS = [
  "uRes", "uCard", "uGrid", "uPos", "uCnt", "uOff", "uRows", "uPitch", "uStep", "uRadius",
  "uBlur", "uStretch", "uSmear", "uRainbow", "uFade", "uFadeY", "uTime", "uWobble", "uEdge",
  "uStart", "uDepth", "uCurve", "uRepeat", "uTex",
] as const

interface GLState {
  gl: WebGLRenderingContext
  prog: WebGLProgram
  vs: WebGLShader
  fs: WebGLShader
  buf: WebGLBuffer
  tex: WebGLTexture
  u: Record<string, WebGLUniformLocation | null>
  maxTex: number
}

interface GLParts {
  prog?: WebGLProgram | null
  vs?: WebGLShader | null
  fs?: WebGLShader | null
  buf?: WebGLBuffer | null
  tex?: WebGLTexture | null
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh)
    return null
  }
  return sh
}

function freeGL(gl: WebGLRenderingContext, parts: GLParts) {
  if (gl.isContextLost()) return
  gl.useProgram(null)
  if (parts.prog) {
    if (parts.vs) gl.detachShader(parts.prog, parts.vs)
    if (parts.fs) gl.detachShader(parts.prog, parts.fs)
    gl.deleteProgram(parts.prog)
  }
  if (parts.vs) gl.deleteShader(parts.vs)
  if (parts.fs) gl.deleteShader(parts.fs)
  if (parts.buf) gl.deleteBuffer(parts.buf)
  if (parts.tex) gl.deleteTexture(parts.tex)
}

function initGL(canvas: HTMLCanvasElement): GLState | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true })
  if (!gl) return null
  const vs = compile(gl, gl.VERTEX_SHADER, VERT)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
  const prog = vs && fs ? gl.createProgram() : null
  if (!vs || !fs || !prog) {
    freeGL(gl, { vs, fs, prog })
    return null
  }
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    freeGL(gl, { vs, fs, prog })
    return null
  }
  gl.useProgram(prog)
  const buf = gl.createBuffer()
  const tex = gl.createTexture()
  if (!buf || !tex) {
    freeGL(gl, { vs, fs, prog, buf, tex })
    return null
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, "aPos")
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  const u: Record<string, WebGLUniformLocation | null> = {}
  UNIFORMS.forEach((n) => (u[n] = gl.getUniformLocation(prog, n)))
  const maxTex = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE) || 2048)
  return { gl, prog, vs, fs, buf, tex, u, maxTex }
}

// Cache decoded images so live filter / selection atlas repaints run in <12ms with zero re-fetch.
const imageCache = new Map<string, Promise<HTMLImageElement | null>>()

function loadImage(src: string): Promise<HTMLImageElement | null> {
  const cached = imageCache.get(src)
  if (cached) return cached
  const p = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.decoding = "async"
    img.onload = () => resolve(img)
    img.onerror = () => {
      warnOnce("img:" + src, "Image failed to load (check the URL and CORS): " + src)
      resolve(null)
    }
    img.src = src
  })
  imageCache.set(src, p)
  return p
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.arcTo(x + w, y, x + w, y + h, rr)
  ctx.arcTo(x + w, y + h, x, y + h, rr)
  ctx.arcTo(x, y + h, x, y, rr)
  ctx.arcTo(x, y, x + w, y, rr)
  ctx.closePath()
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/)
  const lines: string[] = []
  let current = ""
  let i = 0
  for (; i < words.length; i++) {
    const word = words[i]
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width <= maxWidth || !current) {
      current = test
    } else {
      lines.push(current)
      current = word
      if (lines.length === maxLines - 1) {
        // Pack remaining words onto the last line and ellipsize cleanly if needed
        const rest = words.slice(i + 1).join(" ")
        current = rest ? `${current} ${rest}` : current
        break
      }
    }
  }
  if (current) lines.push(current)
  if (lines.length > maxLines) lines.length = maxLines
  const last = lines[lines.length - 1]
  if (last && ctx.measureText(last).width > maxWidth) {
    let trimmed = last
    while (trimmed.length > 3 && ctx.measureText(trimmed + "…").width > maxWidth) {
      trimmed = trimmed.slice(0, -1).trimEnd()
    }
    lines[lines.length - 1] = trimmed + "…"
  }
  return lines
}

function paintEditorialCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cw: number,
  ch: number,
  item: EdgeBlurMarqueeImage,
  locale: "en" | "ar",
  theme: "light" | "dark"
) {
  const isRtl = locale === "ar"
  const isLight = theme === "light"
  const pad = Math.round(cw * 0.056)
  const accent = item.accent || (isLight ? "#1b4dff" : "#4b7bff")

  // Smooth editorial scrims so text baked into the GPU atlas stays razor-sharp
  const topGrad = ctx.createLinearGradient(x, y, x, y + ch * 0.34)
  topGrad.addColorStop(0, isLight ? "rgba(10, 15, 29, 0.56)" : "rgba(7, 11, 20, 0.76)")
  topGrad.addColorStop(1, "rgba(10, 15, 29, 0)")
  ctx.fillStyle = topGrad
  ctx.fillRect(x, y, cw, ch * 0.34)

  const botGrad = ctx.createLinearGradient(x, y + ch * 0.34, x, y + ch)
  botGrad.addColorStop(0, "rgba(10, 15, 29, 0)")
  botGrad.addColorStop(0.56, isLight ? "rgba(10, 15, 29, 0.72)" : "rgba(7, 11, 20, 0.76)")
  botGrad.addColorStop(1, isLight ? "rgba(10, 15, 29, 0.94)" : "rgba(7, 11, 20, 0.96)")
  ctx.fillStyle = botGrad
  ctx.fillRect(x, y + ch * 0.34, cw, ch * 0.66)

  // Live filter dimming overlay harmonised with active site theme
  if (item.dimmed) {
    ctx.fillStyle = isLight ? "rgba(243, 245, 249, 0.78)" : "rgba(7, 11, 20, 0.70)"
    ctx.fillRect(x, y, cw, ch)
  }

  ctx.direction = isRtl ? "rtl" : "ltr"
  const displayFont = isRtl
    ? '"IBM Plex Sans Arabic", "Archivo", sans-serif'
    : '"Archivo", "Plus Jakarta Sans", sans-serif'
  const monoFont = isRtl
    ? '"IBM Plex Sans Arabic", sans-serif'
    : '"JetBrains Mono", ui-monospace, monospace'
  const sansFont = isRtl
    ? '"IBM Plex Sans Arabic", sans-serif'
    : '"Plus Jakarta Sans", sans-serif'

  // Top date badge pill
  if (item.badge) {
    const badgeSize = Math.round(cw * 0.031)
    ctx.font = `600 ${badgeSize}px ${monoFont}`
    const badgeLabel = isRtl ? item.badge : item.badge.toUpperCase()
    const bw = ctx.measureText(badgeLabel).width + pad * 1.1
    const bh = Math.round(badgeSize * 2.05)
    const bx = isRtl ? x + cw - pad - bw : x + pad
    const by = y + pad

    drawRoundedRect(ctx, bx, by, bw, bh, bh / 2)
    if (item.active) {
      ctx.fillStyle = accent
      ctx.strokeStyle = "rgba(255,255,255,0.55)"
    } else if (isLight) {
      ctx.fillStyle = item.dimmed ? "rgba(229, 234, 243, 0.85)" : "rgba(255, 255, 255, 0.92)"
      ctx.strokeStyle = item.dimmed ? "rgba(10, 15, 29, 0.12)" : "rgba(27, 77, 255, 0.25)"
    } else {
      ctx.fillStyle = "rgba(11, 18, 36, 0.82)"
      ctx.strokeStyle = "rgba(125, 163, 255, 0.38)"
    }
    ctx.fill()
    ctx.lineWidth = Math.max(1.5, cw * 0.003)
    ctx.stroke()

    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillStyle = item.active
      ? "#ffffff"
      : isLight
        ? item.dimmed
          ? "#4f5b72"
          : "#1b4dff"
        : "#9dc0ff"
    ctx.fillText(badgeLabel, bx + bw / 2, by + bh / 2 + 1)
  }

  // Top opposite corner venue/city tag
  if (item.venue) {
    const tagSize = Math.round(cw * 0.027)
    ctx.font = `500 ${tagSize}px ${monoFont}`
    ctx.textAlign = isRtl ? "left" : "right"
    ctx.textBaseline = "middle"
    ctx.fillStyle = item.dimmed
      ? isLight
        ? "rgba(79, 91, 114, 0.65)"
        : "rgba(166, 180, 204, 0.45)"
      : "rgba(240, 244, 252, 0.90)"
    const vx = isRtl ? x + pad : x + cw - pad
    const vy = y + pad + Math.round(cw * 0.031)
    ctx.fillText(item.venue, vx, vy, cw * 0.44)
  }

  // Bottom title + role block
  const anchorX = isRtl ? x + cw - pad : x + pad
  const maxTextW = cw - pad * 2
  ctx.textAlign = isRtl ? "right" : "left"
  ctx.textBaseline = "alphabetic"

  const titleSize = Math.round(cw * (isRtl ? 0.049 : 0.049))
  const lineH = Math.round(titleSize * (isRtl ? 1.32 : 1.15))
  let titleTopY = y + ch - pad

  if (item.title) {
    ctx.font = `${isRtl ? 800 : 900} ${titleSize}px ${displayFont}`
    const lines = wrapLines(ctx, item.title, maxTextW, 2)
    ctx.fillStyle = item.dimmed
      ? isLight
        ? "rgba(10, 15, 29, 0.45)"
        : "rgba(240, 244, 252, 0.48)"
      : "#f6f8fe"
    const totalH = lines.length * lineH
    titleTopY = y + ch - pad - totalH
    lines.forEach((line, li) => {
      ctx.fillText(line, anchorX, titleTopY + (li + 1) * lineH - Math.round(titleSize * 0.16))
    })
  }

  if (item.role) {
    const roleSize = Math.round(cw * 0.031)
    ctx.font = `600 ${roleSize}px ${sansFont}`
    ctx.fillStyle = item.dimmed
      ? isLight
        ? "rgba(15, 157, 138, 0.55)"
        : "rgba(45, 212, 191, 0.40)"
      : "#2dd4bf"
    const roleY = titleTopY - Math.round(cw * 0.016)
    ctx.fillText(item.role, anchorX, roleY, maxTextW)
  }

  // Crisp outer rim: glowing Klein Cobalt when inspected, theme-matched hairline otherwise
  const inset = item.active ? Math.max(4, cw * 0.008) : Math.max(1.5, cw * 0.0025)
  ctx.strokeStyle = item.active
    ? isLight
      ? "#1b4dff"
      : "#6d96ff"
    : isLight
      ? item.dimmed
        ? "rgba(10, 15, 29, 0.08)"
        : "rgba(10, 15, 29, 0.16)"
      : item.dimmed
        ? "rgba(240, 244, 252, 0.06)"
        : "rgba(240, 244, 252, 0.18)"
  ctx.lineWidth = item.active ? Math.max(6, cw * 0.015) : Math.max(2, cw * 0.004)
  ctx.strokeRect(x + inset / 2, y + inset / 2, cw - inset, ch - inset)
}

async function buildAtlas(
  items: EdgeBlurMarqueeImage[],
  ratio: number,
  maxTex: number,
  locale: "en" | "ar",
  theme: "light" | "dark"
) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((r) => setTimeout(r, 900)),
    ])
  }
  const n = Math.max(1, items.length)
  const cols = Math.ceil(Math.sqrt(n))
  const rows = Math.ceil(n / cols)
  let cw = Math.min(720, Math.floor(maxTex / cols))
  let ch = Math.round(cw / ratio)
  if (ch * rows > maxTex) {
    ch = Math.floor(maxTex / rows)
    cw = Math.round(ch * ratio)
  }
  const canvas = document.createElement("canvas")
  canvas.width = cols * cw
  canvas.height = rows * ch
  const ctx = canvas.getContext("2d")
  const imgs = await Promise.all(items.map((it) => loadImage(it.src)))
  if (!ctx) return null
  imgs.forEach((img, i) => {
    const item = items[i]
    const x = (i % cols) * cw
    const y = Math.floor(i / cols) * ch
    ctx.save()
    ctx.beginPath()
    ctx.rect(x, y, cw, ch)
    ctx.clip()
    if (!img || !img.naturalWidth) {
      ctx.fillStyle = theme === "light" ? "#dbe3f2" : "#162038"
      ctx.fillRect(x, y, cw, ch)
    } else {
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const w = img.naturalWidth * s
      const h = img.naturalHeight * s
      if (item?.dimmed && "filter" in ctx) {
        ctx.filter =
          theme === "light"
            ? "saturate(0.14) brightness(1.06)"
            : "saturate(0.16) brightness(0.55)"
      }
      ctx.drawImage(img, x + (cw - w) / 2, y + (ch - h) / 2, w, h)
      if ("filter" in ctx) ctx.filter = "none"
    }
    if (item && (item.title || item.badge || item.role || item.dimmed || item.active)) {
      paintEditorialCard(ctx, x, y, cw, ch, item, locale, theme)
    }
    ctx.restore()
  })
  return { canvas, cols, rows }
}

// ---------- component ----------

export function EdgeBlurMarqueeHero({
  images = [],
  rowImages,
  locale = "en",
  theme = "light",
  rows = 3,
  directions = ["ltr", "rtl", "ltr"],
  repeatRows = false,
  speed = 36,
  draggable = true,
  dragMode = "row",
  hoverPause = false,
  cardWidth = 360,
  cardHeight = 270,
  phoneCardWidth = 170,
  phoneCardHeight = 130,
  cardGap = 28,
  rowGap = 28,
  radius = 22,
  sharp = 52,
  curve = 90,
  depth = 70,
  blur = 18,
  stretch = 140,
  smear = 55,
  rainbow = 75,
  wobble = 20,
  sideFade = 4,
  edgeFade = 6,
  backdrop = true,
  backdropShape = "rect",
  backdropWidth = 56,
  backdropHeight = 62,
  backdropSoftness = 20,
  backdropOpacity = 92,
  backdropBlur = 10,
  headline = "Motion that melts at the edges",
  headlineAs = "h1",
  subheadline = "Three endless rows of pictures, each drifting its own way. Grab any row and drag it.",
  buttonText = "Start building",
  buttonHref,
  buttonNewTab = false,
  contentWidth = 640,
  phoneTextScale = 60,
  children,
  topOverlay,
  bottomOverlay,
  onCardClick,
  onCardHover,
  focusCardId,
  background = "#FFFFFF",
  backdropColor,
  headlineColor = "#0E0F12",
  subheadlineColor = "#4A4D55",
  buttonColor = "#0E0F12",
  buttonTextColor = "#FFFFFF",
  className = "",
  style,
}: EdgeBlurMarqueeHeroProps) {
  const reduceMotion = useReducedMotion()
  const hintId = "ebm-hint-" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const rowCount = clamp(Math.round(rows || 3), 1, 3)

  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const inView = useInView(rootRef)

  const clean = (list?: EdgeBlurMarqueeImage[]) => (list || []).filter((p) => p && p.src)
  const perRow = (rowImages || []).map(clean)
  const firstList = perRow.find((l) => l.length) || clean(images)
  const rowLists: EdgeBlurMarqueeImage[][] = []
  for (let r = 0; r < rowCount; r++) {
    if (perRow[r] && perRow[r].length) rowLists.push(perRow[r])
    else rowLists.push(rotate(firstList, Math.ceil((firstList.length * r) / rowCount)))
  }
  const hasImages = firstList.length > 0
  const counts = rowLists.map((l) => l.length)
  const offsets: number[] = []
  let total = 0
  rowLists.forEach((l) => {
    offsets.push(total)
    total += l.length
  })
  const allItems = rowLists.reduce((acc: EdgeBlurMarqueeImage[], l) => acc.concat(l), [])
  const atlasKey = allItems
    .map((p) => `${p.src}|${p.badge || ""}|${p.title || ""}|${p.dimmed ? "1" : "0"}|${p.active ? "1" : "0"}`)
    .join(";") + `::${locale}::${theme}`

  // ---- Size ----
  const [size, setSize] = useState({ w: 1200, h: 760 })
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const read = () => {
      const r = el.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) setSize({ w: r.width, h: r.height })
    }
    read()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(read)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const small = size.w < 810
  const gapY = small ? Math.round(rowGap * 0.6) : rowGap
  const gapX = small ? Math.round(cardGap * 0.6) : cardGap
  const cardW = Math.max(24, small ? phoneCardWidth : cardWidth)
  const cardH = Math.max(24, small ? phoneCardHeight : cardHeight)
  const pitch = cardH + gapY
  const safeRatio = Math.round(clamp(cardW / cardH, 0.2, 5) * 50) / 50
  const step = cardW + gapX
  const edgeSpan = Math.max(size.w / 2, 300)

  // ---- Motion state ----
  const posRef = useRef([0.15, 0.55, 0.35, 0])
  const velRef = useRef([0, 0, 0, 0])
  const hoveredRef = useRef(false)
  const hoverCardIdRef = useRef<string | null>(null)
  const [hoverInteractive, setHoverInteractive] = useState(false)
  const dragRef = useRef({
    active: false,
    rows: [] as number[],
    x: 0,
    y: 0,
    moved: 0,
    starts: [] as number[],
    lastX: 0,
    lastT: 0,
    v: 0,
  })
  const [dragging, setDragging] = useState(false)

  // Gently glide a row when focusCardId changes so the selected event frames beside the center lens.
  useEffect(() => {
    if (!focusCardId) return
    for (let r = 0; r < rowLists.length; r++) {
      const idx = rowLists[r].findIndex((it) => it.id === focusCardId)
      if (idx >= 0) {
        const cnt = rowLists[r].length || 1
        // Place the focused card slightly left/right of center so it shines around the central dossier
        const offsetSlot = r === 1 ? 1.15 : -1.15
        const targetPos = idx + offsetSlot
        let diff = mod(targetPos - posRef.current[r], cnt)
        if (diff > cnt / 2) diff -= cnt
        velRef.current[r] = clamp(diff * 2.4, -7.5, 7.5)
        dirty.current = true
        break
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusCardId])

  // WebGL state
  const [glOk, setGlOk] = useState<boolean | null>(null)
  const glRef = useRef<GLState | null>(null)
  const atlasRef = useRef<{ cols: number; rows: number } | null>(null)
  const dirty = useRef(true)
  const kickRef = useRef<(() => void) | null>(null)
  const flatRow0 = useRef<HTMLDivElement>(null)
  const flatRow1 = useRef<HTMLDivElement>(null)
  const flatRow2 = useRef<HTMLDivElement>(null)
  const flatRowRefs = [flatRow0, flatRow1, flatRow2]
  const flat = glOk === false

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const state = initGL(canvas)
    glRef.current = state
    setGlOk(!!state)
    if (!state) {
      warnOnce("nogl", "WebGL is not available, showing the simple version without the edge effect.")
      return
    }
    const onLost = (e: Event) => {
      e.preventDefault()
      glRef.current = null
      setGlOk(false)
    }
    canvas.addEventListener("webglcontextlost", onLost)
    return () => {
      canvas.removeEventListener("webglcontextlost", onLost)
      freeGL(state.gl, state)
      glRef.current = null
    }
  }, [])

  // Build / repaint GPU texture atlas when items, filters, active selection, or card ratio change.
  useEffect(() => {
    const state = glRef.current
    if (!glOk || !state || !allItems.length) return
    let cancelled = false
    buildAtlas(allItems, safeRatio, state.maxTex, locale, theme).then((atlas) => {
      if (cancelled || !atlas || !glRef.current) return
      const gl = state.gl
      gl.bindTexture(gl.TEXTURE_2D, state.tex)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas.canvas)
      } catch (err) {
        warnOnce("upload:" + atlasKey, "Images are not CORS-enabled, showing the simple version. " + String(err))
        setGlOk(false)
        return
      }
      atlasRef.current = { cols: atlas.cols, rows: atlas.rows }
      dirty.current = true
      if (kickRef.current) kickRef.current()
    })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glOk, atlasKey, safeRatio])

  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 1.5) : 1
  const params = {
    w: size.w,
    h: size.h,
    cardW,
    cardH,
    step,
    pitch,
    radius,
    rowCount,
    counts,
    offsets,
    dirs: directions,
    speed: reduceMotion ? 0 : speed,
    hoverPause,
    wobble: reduceMotion ? 0 : wobble,
    edgeSpan,
    repeatRows,
    sharp,
    curve,
    depth,
    blur,
    stretch,
    smear,
    rainbow,
    sideFade,
    edgeFade,
  }
  const paramsRef = useRef(params)
  paramsRef.current = params
  useEffect(() => {
    dirty.current = true
    if (kickRef.current) kickRef.current()
  })

  useEffect(() => {
    if (glOk === null) return
    let raf = 0
    let alive = true
    let last = 0

    const draw = (time: number) => {
      const pr = paramsRef.current
      const pos = posRef.current
      if (glOk === false) {
        for (let r = 0; r < pr.rowCount; r++) {
          const el = flatRowRefs[r].current
          const n = pr.counts[r] || 1
          if (!el) continue
          const c0 = Math.ceil(pr.w / (2 * n * pr.step)) + 1
          const t = pr.w / 2 - pr.cardW / 2 - (mod(pos[r], n) + c0 * n) * pr.step
          el.style.transform = `translateX(${t.toFixed(2)}px)`
        }
        return true
      }
      const state = glRef.current
      const atlas = atlasRef.current
      const canvas = canvasRef.current
      if (!state || !atlas || !canvas) return false
      const W = Math.max(1, Math.round(pr.w * dpr))
      const H = Math.max(1, Math.round(pr.h * dpr))
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W
        canvas.height = H
      }
      const { gl, u } = state
      gl.viewport(0, 0, W, H)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(u.uRes, W, H)
      gl.uniform2f(u.uCard, pr.cardW * dpr, pr.cardH * dpr)
      gl.uniform2f(u.uGrid, atlas.cols, atlas.rows)
      gl.uniform4f(u.uPos, pos[0], pos[1], pos[2], pos[3])
      gl.uniform4f(u.uCnt, pr.counts[0] || 1, pr.counts[1] || 1, pr.counts[2] || 1, 1)
      gl.uniform4f(u.uOff, pr.offsets[0] || 0, pr.offsets[1] || 0, pr.offsets[2] || 0, 0)
      gl.uniform1f(u.uRows, pr.rowCount)
      gl.uniform1f(u.uPitch, pr.pitch * dpr)
      gl.uniform1f(u.uStep, pr.step * dpr)
      gl.uniform1f(u.uRadius, Math.min(pr.radius, pr.cardW / 2, pr.cardH / 2) * dpr)
      gl.uniform1f(u.uBlur, pr.blur * dpr)
      gl.uniform1f(u.uStretch, pr.stretch / 100)
      gl.uniform1f(u.uDepth, pr.depth / 100)
      gl.uniform1f(u.uCurve, pr.curve / 100)
      gl.uniform1f(u.uRepeat, pr.repeatRows ? 1 : 0)
      gl.uniform1f(u.uSmear, pr.smear / 100)
      gl.uniform1f(u.uRainbow, pr.rainbow / 100)
      gl.uniform1f(u.uFade, pr.sideFade / 100)
      gl.uniform1f(u.uFadeY, pr.edgeFade / 100)
      gl.uniform1f(u.uTime, time / 1000)
      gl.uniform1f(u.uWobble, pr.wobble / 100)
      gl.uniform1f(u.uEdge, pr.edgeSpan * dpr)
      gl.uniform1f(u.uStart, clamp(pr.sharp / 100, 0, 0.95))
      gl.uniform1i(u.uTex, 0)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      return true
    }

    const advance = (time: number) => {
      const pr = paramsRef.current
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0
      last = time
      const pos = posRef.current
      const vel = velRef.current
      const drag = dragRef.current
      const ease = 1 - Math.exp(-dt * 2.5)
      let moved = false
      for (let r = 0; r < pr.rowCount; r++) {
        if (drag.active && drag.rows.indexOf(r) >= 0) continue
        const sign = pr.dirs[r] === "rtl" ? 1 : -1
        const paused = pr.hoverPause && hoveredRef.current
        const target = paused ? 0 : (sign * pr.speed) / Math.max(1, pr.step)
        vel[r] += (target - vel[r]) * ease
        if (Math.abs(vel[r]) > 0.00001) {
          pos[r] += vel[r] * dt
          moved = true
        }
      }
      return moved || drag.active
    }

    const loop = (time: number) => {
      if (!alive) return
      const moved = advance(time)
      if (moved || dirty.current || paramsRef.current.wobble > 0) {
        if (draw(time)) dirty.current = false
      }
      raf = requestAnimationFrame(loop)
    }

    const kick = () => {
      if (inView) return
      cancelAnimationFrame(raf)
      const once = () => {
        if (!alive) return
        if (draw(performance.now())) dirty.current = false
        else raf = requestAnimationFrame(once)
      }
      raf = requestAnimationFrame(once)
    }
    kickRef.current = kick
    if (inView) raf = requestAnimationFrame(loop)
    else kick()
    return () => {
      alive = false
      kickRef.current = null
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glOk, inView, dpr])

  // ---- Exact inverse-shader hit test ----
  const hitTest = (clientX: number, clientY: number) => {
    const el = rootRef.current
    if (!el) return null
    const rect = el.getBoundingClientRect()
    const d0x = clientX - rect.left - rect.width / 2
    const d0y = clientY - rect.top - rect.height / 2
    const xn = d0x / edgeSpan
    const dy = d0y / (1 + (curve / 100) * xn * xn)
    const rr = Math.floor(dy / pitch + rowCount / 2)
    if (!repeatRows && (rr < 0 || rr >= rowCount)) return null
    const r = mod(rr, rowCount)
    const rc = (rr - (rowCount - 1) / 2) * pitch
    const f = d0x / step + posRef.current[r]
    const s = Math.floor(f + 0.5)
    const lx = (f - s) * step
    const ly = dy - rc
    if (Math.abs(lx) > cardW / 2 || Math.abs(ly) > cardH / 2) return null
    const list = rowLists[r]
    if (!list || !list.length) return null
    const idx = mod(s, list.length)
    return { item: list[idx], row: r, index: idx }
  }

  const rowAt = (clientY: number) => {
    const el = rootRef.current
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    const y = clientY - rect.top - rect.height / 2
    const rr = Math.floor(y / pitch + rowCount / 2)
    return repeatRows ? mod(rr, rowCount) : clamp(rr, 0, rowCount - 1)
  }

  const isInteractiveOverlay = (target: EventTarget | null) =>
    target instanceof HTMLElement &&
    !!target.closest("a,button,input,textarea,select,[data-marquee-interactive='true']")

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || isInteractiveOverlay(e.target)) return
    if (!draggable && !onCardClick) return
    const picked = dragMode === "all" ? Array.from({ length: rowCount }, (_, i) => i) : [rowAt(e.clientY)]
    dragRef.current = {
      active: true,
      rows: picked,
      x: e.clientX,
      y: e.clientY,
      moved: 0,
      starts: posRef.current.slice(),
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
    }
    if (draggable) setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current
    if (!d.active) {
      if (onCardClick || onCardHover) {
        if (isInteractiveOverlay(e.target)) {
          if (hoverCardIdRef.current !== null) {
            hoverCardIdRef.current = null
            setHoverInteractive(false)
            onCardHover?.(null)
          }
          return
        }
        const hit = hitTest(e.clientX, e.clientY)
        const nextId = hit?.item?.id ?? hit?.item?.src ?? null
        if (nextId !== hoverCardIdRef.current) {
          hoverCardIdRef.current = nextId
          setHoverInteractive(!!hit)
          onCardHover?.(hit ? hit.item : null)
        }
      }
      return
    }
    const dist = Math.hypot(e.clientX - d.x, e.clientY - d.y)
    d.moved = Math.max(d.moved, dist)
    if (!draggable) return
    const now = performance.now()
    d.v = d.v * 0.4 + ((e.clientX - d.lastX) / Math.max(1, now - d.lastT)) * 0.6
    d.lastX = e.clientX
    d.lastT = now
    d.rows.forEach((r) => {
      posRef.current[r] = d.starts[r] - (e.clientX - d.x) / step
    })
    dirty.current = true
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current
    if (!d.active) return
    const wasClick = d.moved < 7
    if (draggable && !wasClick) {
      const fling = clamp((-d.v * 1000) / step, -25, 25)
      const stale = performance.now() - d.lastT > 80
      d.rows.forEach((r) => {
        velRef.current[r] = stale ? 0 : fling
      })
    }
    d.active = false
    setDragging(false)
    if (wasClick && onCardClick && !isInteractiveOverlay(e.target)) {
      const hit = hitTest(e.clientX, e.clientY)
      if (hit) onCardClick(hit.item, hit.row, hit.index)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
    e.preventDefault()
    const push = e.key === "ArrowRight" ? 4 : -4
    for (let r = 0; r < rowCount; r++) velRef.current[r] += push
  }

  // ---- Text & backdrops ----
  const scale = small ? clamp(phoneTextScale, 20, 100) / 100 : 1
  const HeadTag = headlineAs
  const hint =
    "Use the Left and Right arrow keys to push the rows of cards." +
    (draggable ? " Drag a row sideways to steer, or click any card to inspect its verified dossier." : "")

  const softPct = clamp(backdropSoftness, 0, 50)
  const edge = (dir: string) =>
    `linear-gradient(${dir}, transparent 0%, #000 ${softPct}%, #000 ${100 - softPct}%, transparent 100%)`
  const panelMask =
    backdropShape === "oval"
      ? `radial-gradient(closest-side, #000 ${100 - softPct * 2}%, transparent 100%)`
      : `${edge("to right")}, ${edge("to bottom")}`
  const panelW = small ? Math.max(backdropWidth, 92) : backdropWidth
  const panelBox: React.CSSProperties = {
    width: `${clamp(panelW, 5, 100)}%`,
    height: `${clamp(backdropHeight, 5, 100)}%`,
    WebkitMaskImage: panelMask,
    maskImage: panelMask,
    WebkitMaskComposite: backdropShape === "oval" ? undefined : "source-in",
    maskComposite: backdropShape === "oval" ? undefined : "intersect",
  }

  const fadeX = clamp(sideFade, 0, 40)
  const fadeY = clamp(edgeFade, 0, 40)
  const flatMask =
    `linear-gradient(to right, transparent 0%, #000 ${fadeX}%, #000 ${100 - fadeX}%, transparent 100%), ` +
    `linear-gradient(to bottom, transparent 0%, #000 ${fadeY}%, #000 ${100 - fadeY}%, transparent 100%)`

  const unique: EdgeBlurMarqueeImage[] = []
  rowLists.forEach((l) =>
    l.forEach((p) => {
      if (p.alt && !unique.some((x) => x.alt === p.alt) && unique.length < 30) unique.push(p)
    })
  )

  const showText = !children && (headline || subheadline || buttonText)
  const cursorStyle = dragging
    ? "grabbing"
    : hoverInteractive && onCardClick
      ? "pointer"
      : draggable
        ? "grab"
        : "default"

  return (
    <div
      ref={rootRef}
      dir="ltr"
      role="region"
      aria-roledescription="interactive event marquee"
      aria-label={headline || "Interactive marquee"}
      aria-describedby={hintId}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => (hoveredRef.current = true)}
      onMouseLeave={() => {
        hoveredRef.current = false
        if (hoverCardIdRef.current !== null) {
          hoverCardIdRef.current = null
          setHoverInteractive(false)
          onCardHover?.(null)
        }
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={
        "relative h-full w-full select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ea-accent)] " +
        className
      }
      style={{
        background,
        touchAction: draggable ? "pan-y" : "auto",
        cursor: cursorStyle,
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-webgl-ready={glOk === true ? "true" : "false"}
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ display: flat ? "none" : "block" }}
      />

      {flat && hasImages && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            WebkitMaskImage: flatMask,
            maskImage: flatMask,
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
        >
          {rowLists.map((list, r) => {
            const n = list.length || 1
            const c0 = Math.ceil(size.w / (2 * n * step)) + 1
            const copies = c0 * 2 + 1
            const rc = (r - (rowCount - 1) / 2) * pitch
            const tx = size.w / 2 - cardW / 2 - (mod(posRef.current[r], n) + c0 * n) * step
            const items: React.ReactNode[] = []
            for (let c = 0; c < copies; c++)
              list.forEach((p, i) => {
                const j = c * n + i
                items.push(
                  <div
                    key={j}
                    className="absolute top-0 overflow-hidden"
                    style={{
                      left: j * step,
                      width: cardW,
                      height: cardH,
                      borderRadius: radius,
                      opacity: p.dimmed ? 0.35 : 1,
                      outline: p.active ? "2px solid #6d96ff" : "1px solid rgba(240,244,252,0.16)",
                    }}
                  >
                    <img
                      src={p.src}
                      alt=""
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    {p.title && (
                      <div
                        dir={locale === "ar" ? "rtl" : "ltr"}
                        className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#070b14]/95 via-[#070b14]/25 to-[#070b14]/65 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-[10px] font-semibold text-[#9dc0ff]">
                          <span>{p.badge}</span>
                          <span className="truncate opacity-80">{p.venue}</span>
                        </div>
                        <div>
                          <div className="truncate text-[10px] font-semibold text-[#2dd4bf]">{p.role}</div>
                          <div className="line-clamp-2 text-[14px] font-black leading-tight text-[#f4f7ff]">
                            {p.title}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })
            return (
              <div
                key={r}
                ref={flatRowRefs[r]}
                className="pointer-events-none absolute left-0"
                style={{
                  top: size.h / 2 + rc - cardH / 2,
                  height: cardH,
                  width: 1,
                  transform: `translateX(${tx.toFixed(2)}px)`,
                }}
              >
                {items}
              </div>
            )
          })}
        </div>
      )}

      {/* Soft panel behind the center lens */}
      {backdrop && backdropBlur > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            ...panelBox,
            backdropFilter: `blur(${backdropBlur}px)`,
            WebkitBackdropFilter: `blur(${backdropBlur}px)`,
          }}
        />
      )}
      {backdrop && backdropOpacity > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            ...panelBox,
            background: backdropColor || background,
            opacity: clamp(backdropOpacity, 0, 100) / 100,
          }}
        />
      )}

      {/* Top docked overlay (kicker + live WebGL filter pills) */}
      {topOverlay && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[4]">
          {topOverlay}
        </div>
      )}

      {/* Center focal stage */}
      {(showText || children) && (
        <div
          className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center"
          style={{ padding: small ? "84px 16px 88px" : "88px 32px 92px" }}
        >
          <div
            className="flex w-full flex-col items-center gap-4 text-center"
            style={{ maxWidth: contentWidth }}
          >
            {children ? (
              <div className="pointer-events-auto w-full">{children}</div>
            ) : (
              <>
                {headline ? (
                  <HeadTag
                    className="m-0 font-semibold leading-none tracking-[-0.04em] text-balance"
                    style={{ fontSize: 64 * scale, color: headlineColor }}
                  >
                    {headline}
                  </HeadTag>
                ) : null}
                {subheadline ? (
                  <p
                    className="m-0 max-w-[90%] leading-relaxed text-pretty"
                    style={{ fontSize: small ? 16 : 18, color: subheadlineColor }}
                  >
                    {subheadline}
                  </p>
                ) : null}
                {buttonText ? (
                  <a
                    href={buttonHref || "#"}
                    target={buttonHref && buttonNewTab ? "_blank" : undefined}
                    rel={buttonHref && buttonNewTab ? "noopener noreferrer" : undefined}
                    onClick={buttonHref ? undefined : (e) => e.preventDefault()}
                    className={
                      "pointer-events-auto mt-2 inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium no-underline transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ea-accent)] focus-visible:ring-offset-2 " +
                      (small ? "px-5 py-3 text-sm" : "px-6 py-3.5 text-base")
                    }
                    style={{ background: buttonColor, color: buttonTextColor }}
                  >
                    {buttonText}
                  </a>
                ) : null}
              </>
            )}
          </div>
        </div>
      )}

      {/* Bottom docked overlay (interactive event scrubber strip) */}
      {bottomOverlay && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4]">
          {bottomOverlay}
        </div>
      )}

      <p id={hintId} className="sr-only">
        {hint}
      </p>

      {unique.length > 0 && (
        <ul className="sr-only" aria-label="Events in the marquee">
          {unique.map((p, i) => (
            <li key={i}>{p.title || p.alt}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default EdgeBlurMarqueeHero
