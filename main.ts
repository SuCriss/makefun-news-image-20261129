                                                                                     

                 
                     
                   
                 
                 
                
 

const DATE_LABEL = "29 NOVEMBER 2026";
const WEEKDAY = "SUNDAY";
const EDITION = "EDITION 29.11 / GLOBAL DESK";
const DESIGN_W = 1600;
const DESIGN_H = 1000;
const WIDTH = 1024;
const HEIGHT = 640;

const STORIES          = [
  {
    category: "WORLD",
    headline: "Spain's right wins majority, Sanchez concedes",
    detail: "PP and Vox win snap vote; far right enters government for the first time since 1975",
    region: "EUROPE",
    angle: 216,
  },
  {
    category: "CONFLICT",
    headline: "Houthi missiles test Saudi Arabia as Pakistan deploys",
    detail: "Coalition intercepts projectiles; allies pledge defence under a new trilateral pact",
    region: "MID EAST",
    angle: 320,
  },
  {
    category: "CONFLICT",
    headline: "Russian strikes hit Ukraine as drone attacks escalate",
    detail: "Moscow says it downed 1,246 drones overnight; US-mediated talks continue",
    region: "UKRAINE",
    angle: 266,
  },
  {
    category: "SCIENCE",
    headline: "Ebola deaths pass 6,000 in DR Congo outbreak",
    detail: "Deadliest recorded outbreak: 12,254 confirmed cases across eight provinces",
    region: "CONGO",
    angle: 132,
  },
  {
    category: "WORLD",
    headline: "Taiwan's DPP doubles local wins; China responds",
    detail: "Voters also reject the nuclear-free policy in Saturday's referendum",
    region: "TAIWAN",
    angle: 22,
  },
];

const WIRE           = [
  "Israel okays pilot Gaza stabilisation force",
  "Swiss vote tilts to looser arms exports",
  "Crete strained by weekend migrant arrivals",
  "Peru military helicopter crash kills eight",
  "Myanmar airstrikes kill 70, opposition says",
  "IEA warns on winter energy prices",
];

const COLORS                           = {
  WORLD: "#7CC4FF",
  CLIMATE: "#6EE7B7",
  ECONOMY: "#F5B642",
  CONFLICT: "#FF7C75",
  SCIENCE: "#C4A6FF",
  CULTURE: "#F9A8D4",
};

function esc(value        )         {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrap(value        , maxChars        , limit = 2)           {
  const words = value.split(/\s+/).filter(Boolean);
  const lines           = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word.length > maxChars ? word.slice(0, maxChars) : word;
      continue;
    }
    if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word.length > maxChars ? word.slice(0, maxChars) : word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, limit);
}

function svgText(
  value        ,
  x        ,
  y        ,
  size        ,
  fill        ,
  extra = "",
)         {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(value)}</text>`;
}

function renderHeader()         {
  return [
    `<rect x="0" y="0" width="${DESIGN_W}" height="164" fill="#080D19" opacity="0.72"/>`,
    `<rect x="72" y="42" width="44" height="4" fill="#F5B642"/>`,
    svgText("THE WORLD IN ONE IMAGE", 128, 52, 16, "#F5B642", `letter-spacing="5" font-weight="700"`),
    svgText(`${WEEKDAY} ${DATE_LABEL}`, 72, 136, 58, "#F7F4EC", `font-family="Georgia,serif" font-weight="700" letter-spacing="1"`),
    svgText(EDITION, 1528, 60, 14, "#8C9AB4", `text-anchor="end" letter-spacing="3" font-weight="700"`),
    svgText("GLOBAL NEWS / DAILY COMPILATION", 1528, 88, 14, "#5E6D88", `text-anchor="end" letter-spacing="2"`),
    `<line x1="72" y1="164" x2="1528" y2="164" stroke="#26324B" stroke-width="1"/>`,
  ].join("");
}

function renderStory(story       , index        )         {
  const top = 196 + index * 120;
  const color = COLORS[story.category];
  const lines = wrap(story.headline, 45);
  const wrapped = lines.length > 1;
  const detail = story.detail.length > 84 ? `${story.detail.slice(0, 83)}…` : story.detail;
  const parts           = [
    `<rect x="72" y="${top}" width="3" height="98" fill="${color}"/>`,
    `<rect x="90" y="${top + 4}" width="${story.category.length * 9 + 34}" height="24" rx="3" fill="${color}" opacity="0.14"/>`,
    `<path d="M 96 ${top + 10} L 102 ${top + 16} L 96 ${top + 22} L 90 ${top + 16} Z" fill="${color}"/>`,
    svgText(story.category, 110, top + 21, 12, color, `letter-spacing="2.4" font-weight="700"`),
    svgText(String(index + 1).padStart(2, "0"), 884, top + 30, 15, "#45536E", `text-anchor="end" font-weight="700" letter-spacing="1"`),
  ];
  lines.forEach((line, lineIndex) => {
    parts.push(
      svgText(line, 90, top + (wrapped ? 54 + lineIndex * 24 : 60), wrapped ? 23 : 27, "#F3F1EA", `font-family="Georgia,serif" font-weight="700"`),
    );
  });
  parts.push(svgText(detail, 90, top + (wrapped ? 103 : 94), 15, "#A8B4C9"));
  parts.push(`<line x1="72" y1="${top + 110}" x2="884" y2="${top + 110}" stroke="#202B41" stroke-width="1"/>`);
  return parts.join("");
}

function pinPosition(angle        , cx        , cy        , r        )                   {
  const rad = (angle * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function renderGlobe()         {
  const cx = 1210;
  const cy = 476;
  const r = 232;
  const parts           = [
    `<circle cx="${cx}" cy="${cy}" r="${r + 44}" fill="none" stroke="#1C2740" stroke-width="1" stroke-dasharray="3 9"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0D1526" stroke="#2B3A58" stroke-width="1.5"/>`,
    `<g clip-path="url(#globeClip)">`,
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#globeGlow)"/>`,
  ];
  for (let k = -4; k <= 4; k += 1) {
    const y = cy + k * (r / 5);
    parts.push(
      `<line x1="${cx - r}" y1="${y}" x2="${cx + r}" y2="${y}" stroke="${k === 0 ? "#3D5175" : "#22304B"}" stroke-width="${k === 0 ? 1.6 : 1}"/>`,
    );
  }
  for (const factor of [0.25, 0.5, 0.75]) {
    parts.push(
      `<ellipse cx="${cx}" cy="${cy}" rx="${r * factor}" ry="${r}" fill="none" stroke="#22304B" stroke-width="1"/>`,
    );
  }
  parts.push(`</g>`);

  const pins = STORIES.map((story) => {
    const [x, y] = pinPosition(story.angle, cx, cy, r - 18);
    const color = COLORS[story.category];
    const right = x >= cx;
    const above = y < cy;
    return {
      x,
      y,
      color,
      lx: x + (right ? 18 : -18),
      ly: y + (above ? -14 : 22),
      anchor: right ? "start" : "end",
      story,
    };
  });

  for (let i = 0; i < pins.length; i += 1) {
    const a = pins[i];
    const b = pins[(i + 2) % pins.length];
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 - 38;
    parts.push(
      `<path d="M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}" fill="none" stroke="${a.color}" stroke-width="1" stroke-dasharray="3 7" opacity="0.3"/>`,
    );
  }

  pins.forEach((pin) => {
    const x = pin.x.toFixed(1);
    const y = pin.y.toFixed(1);
    parts.push(`<circle cx="${x}" cy="${y}" r="15" fill="${pin.color}" opacity="0.12"/>`);
    parts.push(`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${pin.color}" stroke-width="1" opacity="0.55"/>`);
    parts.push(`<circle cx="${x}" cy="${y}" r="5" fill="${pin.color}"/>`);
    parts.push(
      svgText(pin.story.region, pin.lx.toFixed(1), pin.ly.toFixed(1), 12, pin.color, `text-anchor="${pin.anchor}" letter-spacing="1.6" font-weight="700"`),
    );
  });

  parts.push(
    svgText("FIVE STORIES / ONE DAY", cx, cy + r + 76, 13, "#6F7F9B", `text-anchor="middle" letter-spacing="4" font-weight="700"`),
  );
  return parts.join("");
}

function renderWire()         {
  const parts           = [
    `<line x1="72" y1="826" x2="1528" y2="826" stroke="#26324B" stroke-width="1"/>`,
    svgText("ALSO ON THE WIRE", 72, 862, 14, "#F5B642", `letter-spacing="4" font-weight="700"`),
  ];
  WIRE.forEach((item, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = 72 + col * 492;
    const y = 900 + row * 38;
    parts.push(`<rect x="${x}" y="${y - 9}" width="6" height="6" fill="#41506C"/>`);
    const clipped = item.length > 49 ? `${item.slice(0, 48)}…` : item;
    parts.push(svgText(clipped, x + 18, y, 15, "#A8B4C9"));
  });
  parts.push(
    svgText("ONE IMAGE · 29.11.26", 1528, 966, 12, "#5E6D88", `text-anchor="end" letter-spacing="3" font-weight="700"`),
  );
  return parts.join("");
}

function renderSvg()         {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="World news summary for ${WEEKDAY} ${DATE_LABEL}">`,
    `<title>World news on ${DATE_LABEL}</title>`,
    `<defs>`,
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0A1020"/><stop offset="100%" stop-color="#141D33"/></linearGradient>`,
    `<radialGradient id="globeGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#1D3B5C" stop-opacity="0.7"/><stop offset="100%" stop-color="#0D1526" stop-opacity="0"/></radialGradient>`,
    `<clipPath id="globeClip"><circle cx="1210" cy="476" r="232"/></clipPath>`,
    `</defs>`,
    `<g transform="scale(${(WIDTH / DESIGN_W).toFixed(4)})">`,
    `<rect width="${DESIGN_W}" height="${DESIGN_H}" fill="url(#bg)"/>`,
    `<g opacity="0.16">`,
    Array.from({ length: 17 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="${DESIGN_H}" stroke="#2A3B5C" stroke-width="1"/>`).join(""),
    Array.from({ length: 11 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="${DESIGN_W}" y2="${i * 100}" stroke="#2A3B5C" stroke-width="1"/>`).join(""),
    `</g>`,
    renderHeader(),
    STORIES.map((story, index) => renderStory(story, index)).join(""),
    renderGlobe(),
    renderWire(),
    `</g>`,
    `</svg>`,
  ].join("");
}

                                    

const FONT                         = {
  A: "01110/10001/10001/11111/10001/10001/10001",
  B: "11110/10001/10001/11110/10001/10001/11110",
  C: "01111/10000/10000/10000/10000/10000/01111",
  D: "11110/10001/10001/10001/10001/10001/11110",
  E: "11111/10000/10000/11110/10000/10000/11111",
  F: "11111/10000/10000/11110/10000/10000/10000",
  G: "01111/10000/10000/10011/10001/10001/01111",
  H: "10001/10001/10001/11111/10001/10001/10001",
  I: "11111/00100/00100/00100/00100/00100/11111",
  J: "00111/00010/00010/00010/00010/10010/01100",
  K: "10001/10010/10100/11000/10100/10010/10001",
  L: "10000/10000/10000/10000/10000/10000/11111",
  M: "10001/11011/10101/10101/10001/10001/10001",
  N: "10001/11001/10101/10011/10001/10001/10001",
  O: "01110/10001/10001/10001/10001/10001/01110",
  P: "11110/10001/10001/11110/10000/10000/10000",
  Q: "01110/10001/10001/10001/10101/10010/01101",
  R: "11110/10001/10001/11110/10100/10010/10001",
  S: "01111/10000/10000/01110/00001/00001/11110",
  T: "11111/00100/00100/00100/00100/00100/00100",
  U: "10001/10001/10001/10001/10001/10001/01110",
  V: "10001/10001/10001/10001/10001/01010/00100",
  W: "10001/10001/10001/10101/10101/11011/10001",
  X: "10001/10001/01010/00100/01010/10001/10001",
  Y: "10001/10001/01010/00100/00100/00100/00100",
  Z: "11111/00001/00010/00100/01000/10000/11111",
  0: "01110/10001/10011/10101/11001/10001/01110",
  1: "00100/01100/00100/00100/00100/00100/01110",
  2: "01110/10001/00001/00010/00100/01000/11111",
  3: "11110/00001/00001/01110/00001/00001/11110",
  4: "00010/00110/01010/10010/11111/00010/00010",
  5: "11111/10000/10000/11110/00001/00001/11110",
  6: "01110/10000/10000/11110/10001/10001/01110",
  7: "11111/00001/00010/00100/01000/01000/01000",
  8: "01110/10001/10001/01110/10001/10001/01110",
  9: "01110/10001/10001/01111/00001/00001/01110",
  ".": "00000/00000/00000/00000/00000/01100/01100",
  ",": "00000/00000/00000/00000/01100/01100/01000",
  ":": "00000/01100/01100/00000/01100/01100/00000",
  "-": "00000/00000/00000/11111/00000/00000/00000",
  "/": "00001/00010/00010/00100/01000/01000/10000",
  "'": "00100/00100/00000/00000/00000/00000/00000",
  "!": "00100/00100/00100/00100/00100/00000/00100",
  "?": "01110/10001/00001/00010/00100/00000/00100",
  "+": "00000/00100/00100/11111/00100/00100/00000",
  "(": "00010/00100/01000/01000/01000/00100/00010",
  ")": "01000/00100/00010/00010/00010/00100/01000",
  " ": "00000/00000/00000/00000/00000/00000/00000",
};

function hexRgb(hex        )      {
  const value = hex.replace("#", "");
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

class Canvas {
           data = new Uint8Array(DESIGN_W * DESIGN_H * 4);

  set(x        , y        , color     , alpha = 1)       {
    const px = Math.round(x);
    const py = Math.round(y);
    if (px < 0 || py < 0 || px >= DESIGN_W || py >= DESIGN_H) return;
    const i = (py * DESIGN_W + px) * 4;
    this.data[i] = Math.round(this.data[i] * (1 - alpha) + color[0] * alpha);
    this.data[i + 1] = Math.round(this.data[i + 1] * (1 - alpha) + color[1] * alpha);
    this.data[i + 2] = Math.round(this.data[i + 2] * (1 - alpha) + color[2] * alpha);
    this.data[i + 3] = 255;
  }

  rect(x        , y        , w        , h        , color     , alpha = 1)       {
    for (let py = y; py < y + h; py += 1) {
      for (let px = x; px < x + w; px += 1) this.set(px, py, color, alpha);
    }
  }

  line(x0        , y0        , x1        , y1        , color     , weight = 1, alpha = 1)       {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let s = 0; s <= steps; s += 1) {
      const t = steps === 0 ? 0 : s / steps;
      this.rect(x0 + (x1 - x0) * t - weight / 2, y0 + (y1 - y0) * t - weight / 2, weight, weight, color, alpha);
    }
  }

  ring(cx        , cy        , r        , color     , weight = 1, alpha = 1)       {
    const steps = Math.ceil(r * 8);
    for (let s = 0; s < steps; s += 1) {
      const a = (s / steps) * Math.PI * 2;
      this.rect(cx + Math.cos(a) * r - weight / 2, cy + Math.sin(a) * r - weight / 2, weight, weight, color, alpha);
    }
  }

  disc(cx        , cy        , r        , color     , alpha = 1)       {
    for (let py = -r; py <= r; py += 1) {
      const span = Math.floor(Math.sqrt(r * r - py * py));
      this.rect(cx - span, cy + py, span * 2 + 1, 1, color, alpha);
    }
  }

  text(value        , x        , y        , pixels        , color     , spacing = 1, alpha = 1)       {
    const scale = Math.max(1, Math.round(pixels / 7));
    const clean = value
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\x20-\x7E]/g, "?");
    let cursor = x;
    for (const char of clean) {
      const glyph = FONT[char] ?? FONT["?"];
      const rows = glyph.split("/");
      for (let row = 0; row < rows.length; row += 1) {
        for (let col = 0; col < 5; col += 1) {
          if (rows[row][col] === "1") {
            this.rect(cursor + col * scale, y + row * scale, scale, scale, color, alpha);
          }
        }
      }
      cursor += 5 * scale + spacing * scale;
    }
  }
}

function u32(value        )           {
  return [(value >>> 24) & 255, (value >>> 16) & 255, (value >>> 8) & 255, value & 255];
}

function concat(parts              )             {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes            )         {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 255] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(kind        , data            )             {
  const type = new TextEncoder().encode(kind);
  return concat([
    new Uint8Array(u32(data.length)),
    type,
    data,
    new Uint8Array(u32(crc32(concat([type, data])))),
  ]);
}

function encodePng(canvas        , zlib                                                )             {
  const scaled = new Uint8Array(WIDTH * HEIGHT * 4);
  for (let y = 0; y < HEIGHT; y += 1) {
    const sourceY = Math.min(DESIGN_H - 1, Math.floor(((y + 0.5) * DESIGN_H) / HEIGHT));
    for (let x = 0; x < WIDTH; x += 1) {
      const sourceX = Math.min(DESIGN_W - 1, Math.floor(((x + 0.5) * DESIGN_W) / WIDTH));
      const sourceIndex = (sourceY * DESIGN_W + sourceX) * 4;
      const targetIndex = (y * WIDTH + x) * 4;
      scaled[targetIndex] = canvas.data[sourceIndex];
      scaled[targetIndex + 1] = canvas.data[sourceIndex + 1];
      scaled[targetIndex + 2] = canvas.data[sourceIndex + 2];
      scaled[targetIndex + 3] = canvas.data[sourceIndex + 3];
    }
  }
  const stride = WIDTH * 4;
  const raw = new Uint8Array((stride + 1) * HEIGHT);
  for (let y = 0; y < HEIGHT; y += 1) {
    raw[y * (stride + 1)] = 0;
    raw.set(scaled.subarray(y * stride, (y + 1) * stride), y * (stride + 1) + 1);
  }
  const ihdr = new Uint8Array(13);
  ihdr.set(u32(WIDTH), 0);
  ihdr.set(u32(HEIGHT), 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return concat([
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", zlib.deflateSync(raw)),
    pngChunk("IEND", new Uint8Array(0)),
  ]);
}

function renderFallbackPng(zlib                                                )             {
  const canvas = new Canvas();
  const top      = [10, 16, 32];
  const bottom      = [20, 29, 51];
  for (let y = 0; y < DESIGN_H; y += 1) {
    const t = y / DESIGN_H;
    canvas.rect(0, y, DESIGN_W, 1, [
      Math.round(top[0] + (bottom[0] - top[0]) * t),
      Math.round(top[1] + (bottom[1] - top[1]) * t),
      Math.round(top[2] + (bottom[2] - top[2]) * t),
    ]);
  }
  const navy      = [8, 13, 25];
  const amber      = [245, 182, 66];
  const cream      = [247, 244, 236];
  const grey      = [140, 154, 180];
  const faint      = [38, 50, 75];
  canvas.rect(0, 0, DESIGN_W, 164, navy, 0.72);
  canvas.rect(72, 42, 44, 4, amber);
  canvas.text("THE WORLD IN ONE IMAGE", 128, 42, 14, amber, 1);
  canvas.text(`${WEEKDAY} ${DATE_LABEL}`, 72, 68, 40, cream, 1);
  canvas.text("GLOBAL DESK", 72, 130, 14, grey, 1);
  canvas.text(EDITION, 1180, 52, 12, grey, 1);
  canvas.line(72, 164, 1528, 164, faint, 1);

  STORIES.forEach((story, index) => {
    const y = 196 + index * 120;
    const color = hexRgb(COLORS[story.category]);
    canvas.rect(72, y, 3, 98, color);
    canvas.disc(96, y + 16, 4, color);
    canvas.text(story.category, 106, y + 4, 12, color, 1);
    const headlineLines = wrap(story.headline, 36);
    headlineLines.forEach((line, lineIndex) => {
      canvas.text(line, 90, y + (headlineLines.length > 1 ? 26 + lineIndex * 24 : 28), headlineLines.length > 1 ? 18 : 21, cream, 0);
    });
    canvas.text(wrap(story.detail, 56, 1)[0], 90, y + (headlineLines.length > 1 ? 88 : 80), 12, grey, 0);
    canvas.line(72, y + 110, 884, y + 110, [32, 43, 65], 1);
  });

  const cx = 1210;
  const cy = 476;
  canvas.ring(cx, cy, 232, [43, 58, 88], 2);
  canvas.ring(cx, cy, 276, [28, 39, 64], 1, 0.7);
  for (let k = -4; k <= 4; k += 1) {
    canvas.line(cx - 232, cy + k * 46, cx + 232, cy + k * 46, k === 0 ? [61, 81, 117] : [34, 48, 75], 1, 0.8);
  }
  STORIES.forEach((story) => {
    const [x, y] = pinPosition(story.angle, cx, cy, 214);
    const color = hexRgb(COLORS[story.category]);
    canvas.ring(x, y, 15, color, 1, 0.6);
    canvas.disc(x, y, 5, color);
    const right = x >= cx;
    canvas.text(story.region, right ? x + 18 : x - 18 - story.region.length * 6, y + 6, 11, color, 0);
  });
  canvas.text("FIVE STORIES / ONE DAY", 1070, 784, 12, [111, 127, 155], 0);

  canvas.line(72, 826, 1528, 826, faint, 1);
  canvas.text("ALSO ON THE WIRE", 72, 848, 13, amber, 1);
  WIRE.forEach((item, index) => {
    const x = 72 + (index % 3) * 492;
    const y = 890 + Math.floor(index / 3) * 38;
    canvas.rect(x, y - 10, 6, 6, [65, 80, 108]);
    canvas.text(wrap(item, 46, 1)[0], x + 18, y - 2, 12, [168, 180, 201], 0);
  });
  canvas.text("ONE IMAGE / 29.11.26", 1280, 966, 11, [94, 109, 136], 0);
  return encodePng(canvas, zlib);
}

async function main()                {
  const fsModule = "node:fs";
  const pathModule = "node:path";
  const osModule = "node:os";
  const urlModule = "node:url";
  const zlibModule = "node:zlib";
  const childModule = "node:child_process";

  const fs = (await import(fsModule))     
                                       
                                                              
                                                                           
                                            
                                                       
   ;
  const path = (await import(pathModule))     
                                        
                                     
   ;
  const os = (await import(osModule))                            ;
  const url = (await import(urlModule))                                                      ;
  const zlib = (await import(zlibModule))                                                  ;
  const child = (await import(childModule))     
                                                                                                                                                                           
   ;
  const proc = (globalThis       ).process     
                      
                                            
                     
   ;
  const log = (globalThis       ).console.log                             ;

  const outputDir = path.resolve(proc.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  fs.mkdirSync(outputDir, { recursive: true });
  const pngPath = path.join(outputDir, "entry.png");
  const svg = renderSvg();
  fs.writeFileSync(path.join(outputDir, "entry.svg"), svg, "utf8");

  const candidates           = [
    proc.env.CHROME_PATH ?? "",
    proc.env.CHROME_BIN ?? "",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean)            ;

  const lookup = proc.platform === "win32" ? "where.exe" : "which";
  for (const name of ["msedge", "chrome", "google-chrome", "chromium", "chromium-browser"]) {
    const found = child.spawnSync(lookup, [name], { encoding: "utf8", timeout: 5000 });
    if (found.status === 0 && found.stdout) {
      candidates.push(...String(found.stdout).split(/\r?\n/).map((line) => line.trim()).filter(Boolean));
    }
  }

  let rendered = false;
  for (const browser of candidates) {
    if (!fs.existsSync(browser)) continue;
    const htmlPath = path.join(os.tmpdir(), "makefun-news-source.html");
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#0A1020}svg{display:block}</style></head><body>${svg}</body></html>`;
    fs.writeFileSync(htmlPath, html, "utf8");
    const result = child.spawnSync(
      browser,
      [
        "--headless",
        "--disable-gpu",
        "--hide-scrollbars",
        "--no-first-run",
        "--no-default-browser-check",
        "--force-device-scale-factor=1",
        `--window-size=${WIDTH},${HEIGHT}`,
        `--screenshot=${pngPath}`,
        url.pathToFileURL(htmlPath).href,
      ],
      { timeout: 60000, stdio: "ignore" },
    );
    fs.rmSync(htmlPath, { force: true });
    if (result.status === 0 && fs.existsSync(pngPath) && fs.readFileSync(pngPath).length > 20000) {
      rendered = true;
      break;
    }
  }

  if (!rendered) fs.writeFileSync(pngPath, renderFallbackPng(zlib));
  log(`Wrote ${pngPath}`);
}

void main();
