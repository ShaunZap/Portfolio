import type {
  Building,
  ChopperEffects,
  ChopperPalette,
  ChopperState,
  ParticleKind,
} from "./types";

const createRandom = (seed: number) => {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
};

const buildScenery = (width: number, height: number) => {
  const random = createRandom(Math.round(width * 13 + height * 7));

  const buildings: Building[] = [];
  const span = width + 140;
  let x = -20;

  while (x < span) {
    const buildingWidth = 16 + random() * 40;
    const buildingHeight = height * (0.06 + random() * 0.2);

    buildings.push({
      x,
      width: buildingWidth,
      height: buildingHeight,
    });

    x += buildingWidth + 5 + random() * 16;
  }

  const clouds = Array.from({ length: 6 }, () => ({
    x: random() * span,
    y: height * (0.08 + random() * 0.55),
    width: 22 + random() * 54,
    speed: 8 + random() * 18,
    opacity: 0.12 + random() * 0.2,
  }));

  return { buildings, clouds, span };
};

export const createEffects = (
  width: number,
  height: number
): ChopperEffects => {
  const scenery = buildScenery(width, height);

  return {
    time: 0,
    particles: [],
    shake: 0,
    flash: 0,
    toast: null,
    buildings: scenery.buildings,
    clouds: scenery.clouds,
    span: scenery.span,
    exhaustTimer: 0,
  };
};

export const resizeEffects = (
  effects: ChopperEffects,
  width: number,
  height: number
) => {
  const scenery = buildScenery(width, height);

  effects.buildings = scenery.buildings;
  effects.clouds = scenery.clouds;
  effects.span = scenery.span;
  effects.particles = effects.particles.filter(
    (particle) => particle.x < width && particle.y < height
  );
};

export const spawnBurst = (
  effects: ChopperEffects,
  x: number,
  y: number,
  count: number,
  kind: ParticleKind,
  speed = 130
) => {
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const velocity = speed * (0.25 + Math.random() * 0.75);
    const life = 0.35 + Math.random() * 0.65;

    effects.particles.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity - (kind === "smoke" ? 20 : 0),
      life,
      maxLife: life,
      size: kind === "smoke" ? 2 + Math.random() * 3 : 1 + Math.random() * 2.4,
      kind,
    });
  }
};

export const setChopperToast = (
  effects: ChopperEffects,
  text: string,
  duration = 1.2
) => {
  effects.toast = { text, ttl: duration, max: duration };
};

export const updateEffects = (
  effects: ChopperEffects,
  dt: number,
  state: ChopperState,
  width: number,
  height: number
) => {
  effects.time += dt;
  effects.shake = Math.max(0, effects.shake - dt * 28);
  effects.flash = Math.max(0, effects.flash - dt * 2.6);

  if (effects.toast) {
    effects.toast.ttl -= dt;
    if (effects.toast.ttl <= 0) effects.toast = null;
  }

  effects.particles = effects.particles.filter((particle) => {
    particle.life -= dt;
    if (particle.life <= 0) return false;

    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vx *= 0.99;
    particle.vy += (particle.kind === "smoke" ? -35 : 260) * dt;

    return (
      particle.x > -20 &&
      particle.x < width + 20 &&
      particle.y > -20 &&
      particle.y < height + 20
    );
  });

  for (const cloud of effects.clouds) {
    cloud.x -= cloud.speed * dt;
    if (cloud.x + cloud.width < -10) {
      cloud.x = effects.span;
    }
  }

  if (state.phase === "playing") {
    effects.exhaustTimer -= dt;

    while (effects.exhaustTimer <= 0) {
      effects.exhaustTimer += 0.055;
      effects.particles.push({
        x: state.chopper.x - state.config.chopperSize * 0.52,
        y: state.chopper.y + state.config.chopperSize * 0.12,
        vx: -34 - Math.random() * 26,
        vy: 10 + Math.random() * 22,
        life: 0.28 + Math.random() * 0.28,
        maxLife: 0.55,
        size: 1.5 + Math.random() * 2,
        kind: "smoke",
      });
    }
  } else {
    effects.exhaustTimer = 0;
  }
};

export const readChopperPalette = (): ChopperPalette => {
  if (typeof window === "undefined") {
    return {
      bg: "#0b0b11",
      panel: "#1a1a1a",
      panelAlt: "#353535",
      line: "#484848",
      lineSoft: "#353535",
      dim: "#707070",
      text: "#c8c8c8",
      bright: "#e0e0e0",
      accent: "#b7f36b",
      accentText: "#b7f36b",
      accentMuted: "rgba(183, 243, 107, 0.16)",
    };
  }

  const styles = getComputedStyle(document.documentElement);
  const value = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;

  return {
    bg: value("--color-brand-1400", "#0b0b11"),
    panel: value("--color-brand-1300", "#1a1a1a"),
    panelAlt: value("--color-brand-1250", "#353535"),
    line: value("--color-brand-1200", "#484848"),
    lineSoft: value("--color-brand-1250", "#353535"),
    dim: value("--color-brand-1000", "#707070"),
    text: value("--color-brand-700", "#c8c8c8"),
    bright: value("--color-brand-500", "#e0e0e0"),
    accent: value("--color-accent", "#b7f36b"),
    accentText: value("--color-accent-text", "#b7f36b"),
    accentMuted: value("--color-accent-muted", "rgba(183, 243, 107, 0.16)"),
  };
};

const drawBackground = (
  ctx: CanvasRenderingContext2D,
  state: ChopperState,
  effects: ChopperEffects,
  palette: ChopperPalette,
  width: number,
  height: number
) => {
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  const grid = 28;
  const offset = (state.distance * 0.16) % grid;

  ctx.save();
  ctx.strokeStyle = palette.lineSoft;
  ctx.globalAlpha = 0.34;
  ctx.lineWidth = 1;

  for (let x = -offset; x <= width; x += grid) {
    ctx.beginPath();
    ctx.moveTo(Math.round(x) + 0.5, 0);
    ctx.lineTo(Math.round(x) + 0.5, height);
    ctx.stroke();
  }

  for (let y = 0; y <= height; y += grid) {
    ctx.beginPath();
    ctx.moveTo(0, Math.round(y) + 0.5);
    ctx.lineTo(width, Math.round(y) + 0.5);
    ctx.stroke();
  }
  ctx.restore();

  const skylineOffset = (state.distance * 0.1) % effects.span;

  ctx.save();
  ctx.globalAlpha = 0.5;
  for (const building of effects.buildings) {
    let x = building.x - skylineOffset;
    if (x + building.width < 0) x += effects.span;
    if (x > width) continue;

    const top = height - building.height;
    ctx.fillStyle = palette.panelAlt;
    ctx.fillRect(x, top, building.width, building.height);
    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 1;
    ctx.strokeRect(
      Math.round(x) + 0.5,
      Math.round(top) + 0.5,
      Math.round(building.width) - 1,
      Math.round(building.height) - 1
    );
  }
  ctx.restore();

  ctx.save();
  for (const cloud of effects.clouds) {
    ctx.globalAlpha = cloud.opacity;
    ctx.strokeStyle = palette.dim;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cloud.x, cloud.y);
    ctx.lineTo(cloud.x + cloud.width, cloud.y);
    ctx.moveTo(cloud.x + cloud.width * 0.2, cloud.y + 4);
    ctx.lineTo(cloud.x + cloud.width * 0.66, cloud.y + 4);
    ctx.stroke();
  }
  ctx.restore();
};

const drawPylonPart = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  palette: ChopperPalette
) => {
  if (height <= 0) return;

  ctx.fillStyle = palette.panel;
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = palette.line;
  ctx.lineWidth = 1;
  ctx.strokeRect(
    Math.round(x) + 0.5,
    Math.round(y) + 0.5,
    Math.round(width) - 1,
    Math.round(height) - 1
  );

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.strokeStyle = palette.lineSoft;
  ctx.globalAlpha = 0.5;

  for (let lineX = x + 6; lineX < x + width; lineX += 8) {
    ctx.beginPath();
    ctx.moveTo(Math.round(lineX) + 0.5, y);
    ctx.lineTo(Math.round(lineX) + 0.5, y + height);
    ctx.stroke();
  }
  ctx.restore();
};

const drawPylons = (
  ctx: CanvasRenderingContext2D,
  state: ChopperState,
  palette: ChopperPalette,
  height: number
) => {
  for (const pylon of state.pylons) {
    const top = pylon.gapY - pylon.gapHeight / 2;
    const bottom = pylon.gapY + pylon.gapHeight / 2;

    drawPylonPart(ctx, pylon.x, 0, pylon.width, top, palette);
    drawPylonPart(
      ctx,
      pylon.x,
      bottom,
      pylon.width,
      height - bottom,
      palette
    );

    ctx.save();
    ctx.fillStyle = palette.accent;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(pylon.x, Math.max(0, top - 2), pylon.width, 2);
    ctx.fillRect(pylon.x, bottom, pylon.width, 2);
    ctx.restore();
  }
};

const drawCores = (
  ctx: CanvasRenderingContext2D,
  state: ChopperState,
  effects: ChopperEffects,
  palette: ChopperPalette
) => {
  for (const core of state.cores) {
    if (core.collected) continue;

    const pulse = 0.75 + Math.sin(effects.time * 4 + core.spin) * 0.25;

    ctx.save();
    ctx.translate(core.x, core.y);
    ctx.rotate(effects.time * 1.1 + core.spin);

    ctx.strokeStyle = palette.accent;
    ctx.fillStyle = palette.accentMuted;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -core.radius);
    ctx.lineTo(core.radius, 0);
    ctx.lineTo(0, core.radius);
    ctx.lineTo(-core.radius, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = palette.accent;
    ctx.globalAlpha = 0.3 * pulse;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(core.x, core.y, core.radius * (2 + pulse * 0.35), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
};

const drawParticles = (
  ctx: CanvasRenderingContext2D,
  effects: ChopperEffects,
  palette: ChopperPalette
) => {
  for (const particle of effects.particles) {
    const alpha = Math.max(0, particle.life / particle.maxLife);

    ctx.save();
    ctx.globalAlpha = alpha * (particle.kind === "smoke" ? 0.45 : 0.9);

    if (particle.kind === "spark") {
      ctx.fillStyle = palette.accent;
      ctx.fillRect(
        particle.x - particle.size / 2,
        particle.y - particle.size / 2,
        particle.size,
        particle.size
      );
    } else if (particle.kind === "debris") {
      ctx.fillStyle = palette.bright;
      ctx.fillRect(
        particle.x - particle.size / 2,
        particle.y - particle.size / 2,
        particle.size,
        particle.size
      );
    } else {
      ctx.fillStyle = palette.dim;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
};

const drawChopper = (
  ctx: CanvasRenderingContext2D,
  state: ChopperState,
  effects: ChopperEffects,
  palette: ChopperPalette
) => {
  const { chopper, config } = state;
  const size = config.chopperSize;
  const scale = size / 36;

  ctx.save();
  ctx.translate(chopper.x, chopper.y);
  ctx.rotate(chopper.rotation * 0.62);

  if (state.invulnerable > 0) {
    ctx.globalAlpha = 0.55 + Math.sin(effects.time * 22) * 0.2;
  }

  if (state.shield > 0) {
    ctx.save();
    ctx.strokeStyle = palette.accent;
    ctx.globalAlpha = 0.3 + Math.sin(effects.time * 3) * 0.08;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.95, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.scale(scale, scale);

  const rotorY = -15;
  const blade = Math.max(0.16, Math.abs(Math.cos(effects.time * 26)));
  ctx.save();
  ctx.strokeStyle = palette.accent;
  ctx.globalAlpha = 0.75;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-22 * blade, rotorY);
  ctx.lineTo(22 * blade, rotorY);
  ctx.stroke();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = palette.accent;
  ctx.beginPath();
  ctx.ellipse(0, rotorY, 22, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = palette.line;
  ctx.lineWidth = 1.4;
  ctx.fillStyle = palette.bright;
  ctx.beginPath();
  ctx.moveTo(-17, 3);
  ctx.lineTo(-7, 1);
  ctx.quadraticCurveTo(-5, -9, 6, -9);
  ctx.quadraticCurveTo(17, -8, 18, 0);
  ctx.quadraticCurveTo(18, 8, 8, 10);
  ctx.lineTo(-7, 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = palette.panelAlt;
  ctx.beginPath();
  ctx.ellipse(7, -2, 6, 4.2, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = palette.line;
  ctx.stroke();

  ctx.fillStyle = palette.bright;
  ctx.strokeStyle = palette.line;
  ctx.beginPath();
  ctx.moveTo(-17, 3);
  ctx.lineTo(-22, -3);
  ctx.lineTo(-18, -5);
  ctx.lineTo(-13, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = palette.line;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-5, 11);
  ctx.lineTo(10, 11);
  ctx.moveTo(-3, 9);
  ctx.lineTo(-3, 13);
  ctx.moveTo(8, 9);
  ctx.lineTo(8, 13);
  ctx.stroke();

  ctx.strokeStyle = palette.accent;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.moveTo(1, 9.5);
  ctx.lineTo(12, 9.5);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = palette.accent;
  ctx.beginPath();
  ctx.arc(0, -8, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(-21, -1);
  ctx.rotate(effects.time * 18);
  ctx.strokeStyle = palette.accent;
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.moveTo(-4, 0);
  ctx.lineTo(4, 0);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
};

const drawHud = (
  ctx: CanvasRenderingContext2D,
  state: ChopperState,
  effects: ChopperEffects,
  palette: ChopperPalette,
  width: number
) => {
  if (state.phase === "ready") return;

  ctx.save();
  ctx.font =
    "600 12px 'Alumni Sans SC', 'Segoe UI', system-ui, sans-serif";
  ctx.textBaseline = "top";

  ctx.fillStyle = palette.dim;
  ctx.textAlign = "left";
  ctx.fillText(`WAVE ${String(state.wave).padStart(2, "0")}`, 12, 12);

  if (state.multiplier > 1) {
    ctx.fillStyle = palette.accentText;
    ctx.fillText(`COMBO x${state.multiplier}`, 12, 28);
  }

  const shieldText = "●".repeat(state.shield) + "○".repeat(
    Math.max(0, state.config.maxShields - state.shield)
  );
  ctx.fillStyle = state.shield > 0 ? palette.accentText : palette.dim;
  ctx.textAlign = "right";
  ctx.fillText(`SHIELD ${shieldText}`, width - 12, 12);

  if (state.phase === "playing" && state.time < 5) {
    ctx.globalAlpha = Math.min(1, (5 - state.time) / 1.5) * 0.7;
    ctx.fillStyle = palette.dim;
    ctx.textAlign = "left";
    ctx.fillText("SPACE / TAP TO CLIMB", 12, state.height - 26);
  }

  ctx.restore();

  if (effects.toast) {
    const alpha = Math.min(1, effects.toast.ttl * 2.2);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font =
      "600 14px 'Alumni Sans SC', 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = palette.accentText;
    ctx.fillText(effects.toast.text, width / 2, state.height - 38);

    const textWidth = ctx.measureText(effects.toast.text).width;
    ctx.strokeStyle = palette.accent;
    ctx.globalAlpha = alpha * 0.4;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width / 2 - textWidth / 2 - 22, state.height - 38);
    ctx.lineTo(width / 2 - textWidth / 2 - 8, state.height - 38);
    ctx.moveTo(width / 2 + textWidth / 2 + 8, state.height - 38);
    ctx.lineTo(width / 2 + textWidth / 2 + 22, state.height - 38);
    ctx.stroke();
    ctx.restore();
  }
};

export const renderChopper = (
  ctx: CanvasRenderingContext2D,
  state: ChopperState,
  effects: ChopperEffects,
  palette: ChopperPalette,
  dpr: number
) => {
  const { width, height } = state;
  const shake = effects.shake;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  if (shake > 0.2) {
    ctx.translate(
      (Math.random() - 0.5) * shake,
      (Math.random() - 0.5) * shake
    );
  }

  drawBackground(ctx, state, effects, palette, width, height);
  drawPylons(ctx, state, palette, height);
  drawCores(ctx, state, effects, palette);
  drawParticles(ctx, effects, palette);
  drawChopper(ctx, state, effects, palette);
  drawHud(ctx, state, effects, palette, width);

  ctx.restore();

  if (effects.flash > 0.01) {
    ctx.save();
    ctx.globalAlpha = effects.flash * 0.14;
    ctx.fillStyle = palette.accent;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }
};
