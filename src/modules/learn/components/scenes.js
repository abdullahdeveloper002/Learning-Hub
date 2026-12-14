import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  EdgesGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  Path,
  PlaneGeometry,
  Shape,
  SRGBColorSpace,
  Vector3,
} from "three";

// The 3D scenes of the lessons (shown by Scene3D.js). A scene is
//   label     what it shows, read aloud
//   controls  sliders: { key, label, min, max, step, value, unit }
//   view      the starting angle { yaw, pitch }
//   distance  how far the camera is (a bigger picture needs more)
//   legend    (values) => [[name, css colour, text]]  a colour key under the picture
//   build({ root, colors })  puts things in the group `root` and returns
//     apply(values)   moves things when a slider changes
//     recolor(colors) when the theme changes
//     labels          name tags on things: [{ text, position, visible }]
//     dispose()
// 1 unit is 100px. `colors` are three.js colours read from the site theme.

const edgeColour = (colors) => colors.fg;

function material(color, opacity = 1) {
  return new MeshStandardMaterial({ color, roughness: 0.72, metalness: 0, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 });
}

function outline(geometry, colors) {
  return new LineSegments(new EdgesGeometry(geometry), new LineBasicMaterial({ color: edgeColour(colors), transparent: true, opacity: 0.45 }));
}

function rect(path, w, h) {
  path.moveTo(-w / 2, -h / 2);
  path.lineTo(w / 2, -h / 2);
  path.lineTo(w / 2, h / 2);
  path.lineTo(-w / 2, h / 2);
  path.closePath();
}

// A flat frame: a rectangle with a rectangular hole.
function frame(outerW, outerH, innerW, innerH, depth) {
  const shape = new Shape();
  rect(shape, outerW, outerH);
  const hole = new Path();
  rect(hole, innerW, innerH);
  shape.holes.push(hole);
  const geometry = new ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function slab(w, h, depth) {
  return new BoxGeometry(w, h, depth);
}

function clear(group) {
  for (const child of [...group.children]) {
    group.remove(child);
    child.traverse((node) => {
      node.geometry?.dispose();
      for (const material of [node.material].flat().filter(Boolean)) {
        material.map?.dispose();
        material.dispose();
      }
    });
  }
}

// ---------------------------------------------------------------------------

const boxModel = {
  css: (v) => `padding: ${v.padding}px;
border: ${v.border}px solid;
margin: ${v.margin}px;`,
  // The colour key for the layers, under the picture (name tags in the picture would overlap).
  legend: (v) => [
    ["margin", "var(--chart-3)", `${v.margin}px`],
    ["border", "var(--chart-2)", `${v.border}px`],
    ["padding", "var(--chart-1)", `${v.padding}px`],
    ["content", "var(--brand)", "200 × 120px"],
  ],
  label: "The CSS box model: content, padding, border and margin, as layers you can pull apart",
  view: { yaw: -0.35, pitch: -0.8 },
  distance: 7.6,
  controls: [
    { key: "padding", label: "padding", min: 0, max: 40, step: 2, value: 20, unit: "px" },
    { key: "border", label: "border", min: 0, max: 20, step: 1, value: 8, unit: "px" },
    { key: "margin", label: "margin", min: 0, max: 50, step: 2, value: 30, unit: "px" },
    { key: "gap", label: "pull apart", min: 0, max: 100, step: 1, value: 55, unit: "%" },
  ],
  build({ root, colors }) {
    const group = new Group();
    root.add(group);
    const layers = [
      { key: "padding", tone: "c1", opacity: 0.9 },
      { key: "border", tone: "c2", opacity: 0.95 },
      { key: "margin", tone: "c3", opacity: 0.5 },
    ];
    let current = colors;
    let last = null;

    function apply(values) {
      last = values;
      clear(group);
      // From the middle outwards: content, then padding, then border, then margin.
      let w = 2;
      let h = 1.2;
      const lift = (values.gap / 100) * 0.55;
      const content = new Mesh(slab(w, h, 0.1), material(current.brand));
      group.add(content, outline(content.geometry, current));
      layers.forEach((layer, order) => {
        const width = values[layer.key] / 100;
        const innerW = w;
        const innerH = h;
        w += width * 2;
        h += width * 2;
        if (width <= 0) return;
        const geometry = frame(w, h, innerW, innerH, 0.1);
        const mesh = new Mesh(geometry, material(current[layer.tone], layer.opacity));
        mesh.position.z = lift * (order + 1);
        mesh.renderOrder = order + 1;
        const lines = outline(geometry, current);
        lines.position.z = mesh.position.z;
        group.add(mesh, lines);
      });
    }

    return {
      apply,
      recolor(next) {
        current = next;
        if (last) apply(last);
      },
      labels: [],
      dispose: () => {
        clear(group);
        root.remove(group);
      },
    };
  },
};

// ---------------------------------------------------------------------------

function faceTexture(text, fill, ink, dot = true, square = false) {
  const canvas = document.createElement("canvas");
  canvas.width = square ? 300 : 440;
  canvas.height = square ? 300 : 280;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = ink;
  if (dot) {
    ctx.beginPath();
    ctx.arc(46, 46, 20, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.font = `600 ${dot ? 56 : 150}px ui-monospace, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 6);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function axis(from, to, color) {
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute([...from, ...to], 3));
  return new LineSegments(geometry, new LineBasicMaterial({ color }));
}

const transform3d = {
  css: (v) => `.parent { perspective: 800px; }\n.card {\n  transform: rotateX(${v.rx}deg) rotateY(${v.ry}deg)\n             rotateZ(${v.rz}deg) scale(${v.scale / 100});\n}`,
  label: "A card turned in 3D with CSS transforms: rotateX, rotateY, rotateZ and scale",
  view: { yaw: -0.4, pitch: 0.2 },
  distance: 7.2,
  controls: [
    { key: "rx", label: "rotateX", min: -180, max: 180, step: 5, value: 25, unit: "deg" },
    { key: "ry", label: "rotateY", min: -180, max: 180, step: 5, value: -35, unit: "deg" },
    { key: "rz", label: "rotateZ", min: -180, max: 180, step: 5, value: 0, unit: "deg" },
    { key: "scale", label: "scale", min: 50, max: 150, step: 5, value: 100, unit: "%" },
  ],
  build({ root, colors }) {
    const group = new Group();
    root.add(group);
    const W = 2.2;
    const H = 1.4;
    let current = colors;
    let card;
    let ghost;
    let axes;
    const labels = [
      { text: "X", position: new Vector3(1.8, 0, 0), visible: true },
      { text: "Y", position: new Vector3(0, -1.45, 0), visible: true },
      { text: "Z", position: new Vector3(0, 0, 1.7), visible: true },
    ];
    let last = { rx: 25, ry: -35, rz: 0, scale: 100 };

    function make() {
      clear(group);
      const side = material(current.brand);
      const faces = [side, side, side, side, new MeshStandardMaterial({ map: faceTexture("front", current.brandHex, current.contrastHex), roughness: 0.7 }), new MeshStandardMaterial({ map: faceTexture("back", current.c2Hex, current.contrastHex), roughness: 0.7 })];
      card = new Mesh(new BoxGeometry(W, H, 0.08), faces);
      ghost = outline(new BoxGeometry(W, H, 0.08), current);
      ghost.material.opacity = 0.22;
      // The axes of CSS: x goes right, y goes DOWN, z comes towards you.
      axes = new Group();
      axes.add(axis([0, 0, 0], [1.6, 0, 0], current.fgMuted), axis([0, 0, 0], [0, -1.25, 0], current.fgMuted), axis([0, 0, 0], [0, 0, 1.5], current.fgMuted));
      group.add(card, ghost, axes);
      apply(last);
    }

    function apply(values) {
      last = values;
      if (!card) return;
      const rad = (d) => (d * Math.PI) / 180;
      // CSS has y pointing down and three.js has y pointing up, so two of the angles flip.
      card.rotation.set(-rad(values.rx), rad(values.ry), -rad(values.rz), "XYZ");
      card.scale.setScalar(values.scale / 100);
    }
    make();

    return {
      apply,
      recolor(next) {
        current = next;
        make();
      },
      labels,
      dispose: () => {
        clear(group);
        root.remove(group);
      },
    };
  },
};

// ---------------------------------------------------------------------------

const stacking = {
  legend: (v) => [
    ["A", "var(--chart-1)", `z-index: ${v.a}`],
    ["B", "var(--chart-2)", `z-index: ${v.b}`],
    ["C", "var(--chart-3)", `z-index: ${v.c}`],
  ],
  css: (v) => `.a { position: relative; z-index: ${v.a}; }\n.b { position: relative; z-index: ${v.b}; }\n.c { position: relative; z-index: ${v.c}; }`,
  label: "Three overlapping boxes: z-index decides which one is on top",
  view: { yaw: -0.5, pitch: -0.55 },
  distance: 7.4,
  controls: [
    { key: "a", label: "A  z-index", min: 0, max: 5, step: 1, value: 1, unit: "" },
    { key: "b", label: "B  z-index", min: 0, max: 5, step: 1, value: 3, unit: "" },
    { key: "c", label: "C  z-index", min: 0, max: 5, step: 1, value: 2, unit: "" },
  ],
  build({ root, colors }) {
    const group = new Group();
    root.add(group);
    let current = colors;
    let last = { a: 1, b: 3, c: 2 };
    const names = ["a", "b", "c"];
    const tones = ["c1", "c2", "c3"];
    const spots = [
      [-0.7, 0.35],
      [0, 0],
      [0.7, -0.35],
    ];

    function apply(values) {
      last = values;
      clear(group);
      const pageShape = new PlaneGeometry(4, 2.6);
      const page = new Mesh(pageShape, material(current.muted, 1));
      page.position.z = -0.45;
      const pageLines = outline(pageShape, current);
      pageLines.position.z = -0.44;
      group.add(page, pageLines);
      // Higher z-index is on top. When two are equal, the one that comes later in the HTML wins.
      const order = names.map((name, i) => ({ name, i, z: values[name] })).sort((p, q) => p.z - q.z || p.i - q.i);
      order.forEach(({ name, i }, rank) => {
        const geometry = slab(1.9, 1.2, 0.06);
        const side = material(current[tones[i]]);
        const top = new MeshStandardMaterial({ map: faceTexture(name.toUpperCase(), current[`${tones[i]}Hex`], current.contrastHex, false), roughness: 0.72 });
        const mesh = new Mesh(geometry, [side, side, side, side, top, side]);
        const lift = rank * 0.42;
        mesh.position.set(spots[i][0], spots[i][1], lift);
        const lines = outline(geometry, current);
        lines.position.copy(mesh.position);
        group.add(mesh, lines);
      });
    }
    apply(last);

    return {
      apply,
      recolor(next) {
        current = next;
        apply(last);
      },
      labels: [],
      dispose: () => {
        clear(group);
        root.remove(group);
      },
    };
  },
};

// ---------------------------------------------------------------------------

const cube = {
  css: (v) => `.scene { perspective: ${v.perspective}px; }
.cube {
  transform-style: preserve-3d;
  transform: rotateX(${v.rx}deg) rotateY(${v.ry}deg);
}`,
  label: "A cube turned in 3D: perspective makes near things bigger and far things smaller",
  view: { yaw: 0, pitch: 0 },
  distance: 8,
  // perspective: 800px puts the viewer 8 units (800px) from the screen.
  camera: (v) => ({ distance: v.perspective / 100 }),
  controls: [
    { key: "rx", label: "rotateX", min: -180, max: 180, step: 5, value: -25, unit: "deg" },
    { key: "ry", label: "rotateY", min: -180, max: 180, step: 5, value: 35, unit: "deg" },
    { key: "perspective", label: "perspective", min: 300, max: 1600, step: 50, value: 700, unit: "px" },
  ],
  build({ root, colors }) {
    const group = new Group();
    root.add(group);
    let current = colors;
    let last = { rx: -25, ry: 35, perspective: 700 };
    let box = null;

    function make() {
      clear(group);
      const tones = [current.brandHex, current.c1Hex, current.c2Hex, current.c3Hex, current.c4Hex, current.c5Hex];
      // The six faces of a BoxGeometry are: right, left, top, bottom, front, back.
      const faces = ["3", "4", "5", "6", "1", "2"].map(
        (n, i) => new MeshStandardMaterial({ map: faceTexture(n, tones[["3", "4", "5", "6", "1", "2"].indexOf(n) === -1 ? 0 : i], current.contrastHex, false, true), roughness: 0.7 }),
      );
      box = new Mesh(new BoxGeometry(2, 2, 2), faces);
      group.add(box, outline(box.geometry, current));
      apply(last);
    }

    function apply(values) {
      last = values;
      if (!box) return;
      const rad = (d) => (d * Math.PI) / 180;
      // CSS has y pointing down, so two angles flip (see the transform-3d scene).
      group.rotation.set(-rad(values.rx), rad(values.ry), 0, "XYZ");
    }
    make();

    return {
      apply,
      recolor(next) {
        current = next;
        make();
      },
      labels: [],
      dispose: () => {
        clear(group);
        root.remove(group);
      },
    };
  },
};

export const SCENES = { "box-model": boxModel, "transform-3d": transform3d, stacking, cube };
