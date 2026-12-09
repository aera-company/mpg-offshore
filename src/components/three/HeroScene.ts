// HeroScene — previz em tempo real da Hero V01 (MPG Offshore).
// Conjunto conceitual pistão + biela, 100% procedural (nenhum asset pago,
// nenhuma peça específica de catálogo). Three.js puro, isolado e carregado
// sob demanda pelo CinematicHero. O filme final pode trocar este módulo por
// uma frame-sequence pré-renderizada mantendo a mesma coreografia.
import * as THREE from "three";
import { Brush, Evaluator, SUBTRACTION } from "three-bvh-csg";

export type AnchorId =
  | "crown"
  | "rings"
  | "pin"
  | "rod"
  | "shells"
  | "cap"
  | "bolts";

export type AnchorPoint = { x: number; y: number; visible: boolean };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -9 * t));

const ROD_L = 3.4; // distância entre centros (unidades de cena)
const PIN_Y = -1.25;

/** Perfil com micro-chanfros: mantém arestas nítidas em LatheGeometry. */
function profile(pts: [number, number][], b = 0.008): THREE.Vector2[] {
  const out: THREE.Vector2[] = [];
  for (let i = 0; i < pts.length; i++) {
    const p = new THREE.Vector2(...pts[i]);
    if (i === 0 || i === pts.length - 1) {
      out.push(p);
      continue;
    }
    const prev = new THREE.Vector2(...pts[i - 1]);
    const next = new THREE.Vector2(...pts[i + 1]);
    const d1 = prev.clone().sub(p);
    const d2 = next.clone().sub(p);
    const l1 = Math.min(b, d1.length() * 0.4);
    const l2 = Math.min(b, d2.length() * 0.4);
    out.push(p.clone().add(d1.normalize().multiplyScalar(l1)));
    out.push(p.clone().add(d2.normalize().multiplyScalar(l2)));
  }
  return out;
}

function tube(rIn: number, rOut: number, len: number, seg = 96, phiStart = 0, phiLen = Math.PI * 2) {
  const h = len / 2;
  const g = new THREE.LatheGeometry(
    profile([
      [rIn, -h],
      [rOut, -h],
      [rOut, h],
      [rIn, h],
      [rIn, -h],
    ], 0.012),
    seg,
    phiStart,
    phiLen,
  );
  return g;
}

/** Textura de usinagem: linhas finas ao longo de V (torneado/escovado). */
function turnedTexture(seed = 1, contrast = 0.5) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 1024;
  const ctx = c.getContext("2d")!;
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280), s / 233280);
  let v = 0.5;
  for (let y = 0; y < c.height; y++) {
    v = clamp(v + (rnd() - 0.5) * contrast, 0.15, 0.85);
    const fine = v + (rnd() - 0.5) * contrast * 0.6;
    const g = Math.round(clamp(fine) * 255);
    ctx.fillStyle = `rgb(${g},${g},${g})`;
    ctx.fillRect(0, y, c.width, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Ruído isotrópico fino: superfície forjada/jateada da biela. */
function forgedTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(256, 256);
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647), s / 2147483647);
  for (let i = 0; i < img.data.length; i += 4) {
    const g = 110 + rnd() * 90;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = g;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

/** Estúdio procedural: softboxes emissivos → PMREM. Sem HDRI externo. */
function studioEnvironment(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020406);
  const box = (
    color: number,
    intensity: number,
    w: number,
    h: number,
    pos: [number, number, number],
  ) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      }),
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  // key frio, longo e estreito (luz lateral de estúdio automotivo)
  box(0xdfe9f5, 10, 3.2, 26, [-15, 5, 9]);
  // tira superior fina: desenha as arestas
  box(0xffffff, 9, 16, 1.6, [2, 17, -3]);
  // contraluz quente: riqueza cinematográfica pontual
  box(0xff8a3a, 12, 2.4, 20, [15, 1, -10]);
  // preenchimento azul da marca, baixo e discreto
  box(0x247bc1, 3.4, 26, 10, [0, -15, 7]);
  // recorte frontal fraco para leitura das faces
  box(0x9fb0c4, 1.5, 26, 18, [4, 3, 18]);
  // teto amplo e suave: tira o preto dos planos voltados para cima
  box(0x6f8196, 0.9, 40, 40, [0, 22, 6]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(scene, 0.035);
  pmrem.dispose();
  scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
  });
  return rt;
}

type Part = { obj: THREE.Object3D; base: THREE.Vector3; off: THREE.Vector3 };

export class HeroScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  private root = new THREE.Group(); // inclinação de composição
  private spin = new THREE.Group(); // giro do conjunto
  private parts: Part[] = [];
  private anchors = new Map<AnchorId, THREE.Object3D>();
  private ghost = new THREE.Group();
  private ghostMat = new THREE.LineBasicMaterial({
    color: 0x4aa3ea,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  private envRT: THREE.WebGLRenderTarget;
  private macroAnchor = new THREE.Object3D();
  private w = 1;
  private h = 1;
  private disposed = false;

  progress = 0; // scroll 0→1
  intro = 0; // abertura 0→1 (tempo)
  drift = 0; // respiro contínuo (rad)

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.94;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(0x000000, 0);

    this.envRT = studioEnvironment(this.renderer);
    this.scene.environment = this.envRT.texture;

    this.build();
    this.root.add(this.spin);
    this.scene.add(this.root);
    // compila todos os shaders já na montagem (inclusive o traço técnico da
    // cena 05), para o primeiro quadro visível no scroll não engasgar
    this.ghost.visible = true;
    this.renderer.compile(this.scene, this.camera);
    this.ghost.visible = false;
  }

  // ---------------------------------------------------------------- build
  private build() {
    const turned = turnedTexture(3, 0.5);
    turned.repeat.set(1, 3);
    const turnedFine = turnedTexture(11, 0.35);
    turnedFine.repeat.set(1, 1);
    const forged = forgedTexture();

    const alu = new THREE.MeshPhysicalMaterial({
      color: 0xc6ccd3,
      metalness: 1,
      roughness: 0.4,
      roughnessMap: turned,
      bumpMap: turned,
      bumpScale: 0.12,
      clearcoat: 0.15,
      clearcoatRoughness: 0.4,
    });
    const steelPolished = new THREE.MeshPhysicalMaterial({
      color: 0xd5dae0,
      metalness: 1,
      roughness: 0.16,
      roughnessMap: turnedFine,
      bumpMap: turnedFine,
      bumpScale: 0.12,
    });
    const ringSteel = new THREE.MeshPhysicalMaterial({
      color: 0x565c64,
      metalness: 1,
      roughness: 0.22,
    });
    const forgedSteel = new THREE.MeshPhysicalMaterial({
      color: 0x8d959e,
      metalness: 1,
      roughness: 0.56,
      roughnessMap: forged,
      bumpMap: forged,
      bumpScale: 0.9,
    });
    const darkSteel = new THREE.MeshPhysicalMaterial({
      color: 0x30353b,
      metalness: 1,
      roughness: 0.38,
    });
    const bronze = new THREE.MeshPhysicalMaterial({
      color: 0xb98a4e,
      metalness: 1,
      roughness: 0.3,
      roughnessMap: turnedFine,
    });

    const ev = new Evaluator();
    ev.useGroups = false;
    ev.attributes = ["position", "normal", "uv"];
    const cut = (a: THREE.BufferGeometry, b: THREE.BufferGeometry) => {
      const A = new Brush(a);
      const B = new Brush(b);
      A.updateMatrixWorld();
      B.updateMatrixWorld();
      const g = ev.evaluate(A, B, SUBTRACTION).geometry;
      a.dispose();
      b.dispose();
      return g;
    };

    const add = (
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      pos: [number, number, number],
      off: [number, number, number],
    ) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(...pos);
      this.spin.add(m);
      this.parts.push({
        obj: m,
        base: m.position.clone(),
        off: new THREE.Vector3(...off),
      });
      return m;
    };
    const anchor = (id: AnchorId, parent: THREE.Object3D, p: [number, number, number]) => {
      const o = new THREE.Object3D();
      o.position.set(...p);
      parent.add(o);
      this.anchors.set(id, o);
    };

    // ---- pistão (torno + furo do pino por CSG) ---------------------------
    const pistonProfile = profile([
      [0, -0.11],
      [0.46, -0.11],
      [0.64, -0.015],
      [0.955, 0],
      [1, -0.045],
      [1, -0.2],
      [0.9, -0.2],
      [0.9, -0.275],
      [1, -0.275],
      [1, -0.375],
      [0.9, -0.375],
      [0.9, -0.45],
      [1, -0.45],
      [1, -0.55],
      [0.9, -0.55],
      [0.9, -0.625],
      [1, -0.625],
      [1, -0.76],
      [0.905, -0.76],
      [0.905, -0.87],
      [0.992, -0.87],
      [0.992, -1.96],
      [0.965, -2.0],
      [0.87, -2.0],
      [0.87, -1.0],
      [0.8, -0.72],
      [0.55, -0.5],
      [0, -0.46],
    ]);
    let pistonGeo: THREE.BufferGeometry = new THREE.LatheGeometry(pistonProfile, 160);
    const bore = new THREE.CylinderGeometry(0.37, 0.37, 3, 64).rotateX(Math.PI / 2);
    bore.translate(0, PIN_Y, 0);
    pistonGeo = cut(pistonGeo, bore);
    const piston = add(pistonGeo, alu, [0, 0, 0], [0, 1.15, 0]);
    anchor("crown", piston, [0.7, -0.02, 0.7]);
    this.macroAnchor.position.set(0.62, -0.42, 0.78);
    piston.add(this.macroAnchor);

    // cubos do pino (visíveis pelo furo e por baixo)
    for (const s of [-1, 1]) {
      const boss = tube(0.37, 0.56, 0.44, 64).rotateX(Math.PI / 2);
      const b = new THREE.Mesh(boss, darkSteel);
      b.position.set(0, PIN_Y, s * 0.64);
      piston.add(b);
    }

    // ---- anéis -----------------------------------------------------------
    const ringY = [-0.2375, -0.4125, -0.5875, -0.815];
    ringY.forEach((y, i) => {
      const hgt = i === 3 ? 0.1 : 0.066;
      const g = new THREE.LatheGeometry(
        profile(
          [
            [0.905, -hgt / 2],
            [1.012, -hgt / 2],
            [1.012, hgt / 2],
            [0.905, hgt / 2],
            [0.905, -hgt / 2],
          ],
          0.006,
        ),
        160,
        0.05 + i * 1.9,
        Math.PI * 2 - 0.05,
      );
      const r = add(g, ringSteel, [0, y, 0], [0, 1.42 + (3 - i) * 0.24 - y, 0]);
      if (i === 0) anchor("rings", r, [0.72, 0, 0.72]);
    });

    // ---- pino ------------------------------------------------------------
    const pinGeo = tube(0.2, 0.362, 1.72, 96).rotateX(Math.PI / 2);
    const pin = add(pinGeo, steelPolished, [0, PIN_Y, 0], [0, 1.15, -3.0]);
    anchor("pin", pin, [0, 0, -0.9]);

    // ---- biela (extrusão + alívios em I por CSG) -------------------------
    const T = 0.6; // espessura
    const extrude = (shape: THREE.Shape, depth = T, bevel = 0.035) => {
      const g = new THREE.ExtrudeGeometry(shape, {
        depth: depth - bevel * 2,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 3,
        curveSegments: 48,
      });
      g.translate(0, 0, -(depth - bevel * 2) / 2);
      return g;
    };
    const rod = new THREE.Shape();
    rod.moveTo(-1.28, -ROD_L);
    rod.lineTo(-1.28, -ROD_L + 0.32);
    rod.bezierCurveTo(-1.28, -ROD_L + 0.95, -0.4, -ROD_L + 0.95, -0.37, -ROD_L + 1.55);
    rod.lineTo(-0.27, -0.6);
    rod.absarc(0, 0, 0.6, Math.PI * 1.36, -Math.PI * 0.36, true);
    rod.lineTo(0.37, -ROD_L + 1.55);
    rod.bezierCurveTo(0.4, -ROD_L + 0.95, 1.28, -ROD_L + 0.95, 1.28, -ROD_L + 0.32);
    rod.lineTo(1.28, -ROD_L);
    rod.lineTo(0.8, -ROD_L);
    rod.absarc(0, -ROD_L, 0.8, 0, Math.PI, false);
    rod.lineTo(-1.28, -ROD_L);
    const eye = new THREE.Path();
    eye.absarc(0, 0, 0.42, 0, Math.PI * 2, true);
    rod.holes.push(eye);
    let rodGeo: THREE.BufferGeometry = extrude(rod);
    // alívio da alma (perfil I) nas duas faces
    const web = new THREE.Shape();
    web.moveTo(-0.15, -0.82);
    web.lineTo(0.15, -0.82);
    web.lineTo(0.22, -ROD_L + 1.5);
    web.lineTo(-0.22, -ROD_L + 1.5);
    web.closePath();
    for (const s of [-1, 1]) {
      const pocket = new THREE.ExtrudeGeometry(web, {
        depth: 0.4,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 2,
      });
      pocket.translate(0, 0, s > 0 ? T / 2 - 0.16 : -T / 2 - 0.4 + 0.16);
      rodGeo = cut(rodGeo, pocket);
    }
    const rodMesh = add(rodGeo, forgedSteel, [0, PIN_Y, 0], [0, 0, 0]);
    anchor("rod", rodMesh, [0.32, -1.7, 0.3]);

    // bucha do olhal (bronze, como nas fotos de referência dos flyers)
    const bush = tube(0.365, 0.42, T + 0.02, 96).rotateX(Math.PI / 2);
    add(bush, bronze, [0, PIN_Y, 0], [0, 0, 1.45]);

    // ---- capa da cabeça --------------------------------------------------
    const cap = new THREE.Shape();
    cap.moveTo(-1.28, -ROD_L);
    cap.lineTo(-0.8, -ROD_L);
    cap.absarc(0, -ROD_L, 0.8, Math.PI, Math.PI * 2, false);
    cap.lineTo(1.28, -ROD_L);
    cap.lineTo(1.28, -ROD_L - 0.3);
    cap.bezierCurveTo(1.28, -ROD_L - 0.85, 0.7, -ROD_L - 1.08, 0, -ROD_L - 1.08);
    cap.bezierCurveTo(-0.7, -ROD_L - 1.08, -1.28, -ROD_L - 0.85, -1.28, -ROD_L - 0.3);
    cap.closePath();
    const capMesh = add(extrude(cap), forgedSteel, [0, PIN_Y, 0], [0, -1.05, 0]);
    anchor("cap", capMesh, [0.9, -ROD_L - 0.7, 0.3]);

    // ---- bronzinas -------------------------------------------------------
    const shellUp = tube(0.74, 0.8, 0.5, 96, Math.PI / 2, Math.PI).rotateX(Math.PI / 2);
    const shellDn = tube(0.74, 0.8, 0.5, 96, -Math.PI / 2, Math.PI).rotateX(Math.PI / 2);
    const su = add(shellUp, bronze, [0, PIN_Y - ROD_L, 0], [0, 0, 1.7]);
    add(shellDn, bronze, [0, PIN_Y - ROD_L, 0], [0, -0.62, 1.7]);
    anchor("shells", su, [0.55, 0.6, 0.25]);

    // ---- parafusos -------------------------------------------------------
    for (const s of [-1, 1]) {
      const g = new THREE.Group();
      const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 1.5, 24), darkSteel);
      shank.position.y = 0.2;
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.17, 6), darkSteel);
      head.position.y = -0.62;
      const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.15, 6), darkSteel);
      nut.position.y = 1.0;
      g.add(shank, head, nut);
      g.position.set(s * 1.04, PIN_Y - ROD_L - 0.1, 0);
      this.spin.add(g);
      this.parts.push({ obj: g, base: g.position.clone(), off: new THREE.Vector3(0, -1.9, 0) });
      if (s === 1) anchor("bolts", g, [0.2, -0.62, 0.2]);
    }

    // centraliza o conjunto na origem do giro
    this.spin.position.y = 2.9;

    // ---- "application": linha de cilindros em traço técnico --------------
    const ghostPiston = new THREE.EdgesGeometry(
      new THREE.LatheGeometry(pistonProfile.slice(6, 48), 40),
      25,
    );
    const liner = new THREE.EdgesGeometry(
      new THREE.CylinderGeometry(1.07, 1.07, 4.4, 40, 1, true),
      25,
    );
    const rodEdges = new THREE.EdgesGeometry(rodGeo, 35);
    const web1 = new THREE.EdgesGeometry(new THREE.CylinderGeometry(1.25, 1.25, 0.28, 40, 1, true).rotateX(Math.PI / 2), 25);
    const STROKE = 0.7;
    for (let k = -3; k <= 3; k++) {
      const u = new THREE.Group();
      u.position.z = k * 2.75;
      const ln = new THREE.LineSegments(liner, this.ghostMat);
      ln.position.y = -1.5;
      u.add(ln);
      for (const s of [-1, 1]) {
        const w = new THREE.LineSegments(web1, this.ghostMat);
        w.position.set(0, PIN_Y - ROD_L - STROKE * 0.4, s * 0.62);
        u.add(w);
      }
      if (k !== 0) {
        const dy = STROKE * (Math.cos((k * 2 * Math.PI) / 3) - 1);
        const p = new THREE.LineSegments(ghostPiston, this.ghostMat);
        p.position.y = dy;
        const r = new THREE.LineSegments(rodEdges, this.ghostMat);
        r.position.y = PIN_Y + dy;
        u.add(p, r);
      }
      this.ghost.add(u);
    }
    // linha de centro do virabrequim
    const axis = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, PIN_Y - ROD_L, -11),
      new THREE.Vector3(0, PIN_Y - ROD_L, 11),
    ]);
    this.ghost.add(new THREE.Line(axis, this.ghostMat));
    this.ghost.visible = false;
    this.spin.add(this.ghost);
  }

  // ---------------------------------------------------------------- frame
  resize(w: number, h: number, dpr: number) {
    this.w = w;
    this.h = h;
    this.renderer.setPixelRatio(Math.min(dpr, w < 768 ? 1.75 : 2));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  render() {
    if (this.disposed) return;
    const p = this.progress;
    const portrait = this.camera.aspect < 0.9;
    const narrow = clamp((1.5 - this.camera.aspect) / 0.6); // 0 wide → 1 portrait

    // --- coreografia por scroll -----------------------------------------
    const explode = ss(0.3, 0.5, p) * (1 - ss(0.6, 0.7, p));
    const upright = ss(0.56, 0.7, p) * (1 - ss(0.84, 0.96, p));
    const ghost = ss(0.66, 0.76, p) * (1 - ss(0.84, 0.92, p));
    const finale = ss(0.84, 0.935, p); // pose final assentada antes da foto voltar

    const rotY =
      -0.55 + (Math.PI * 2 + 0.2) * ss(0, 0.46, p) + 0.35 * ss(0.56, 0.7, p) - 0.55 * finale;
    let tiltZ = mix(-0.4, -0.12, ss(0.26, 0.42, p));
    tiltZ = mix(tiltZ, 0, upright);
    tiltZ = mix(tiltZ, -0.4, finale);
    const tiltX = mix(mix(0.1, 0, Math.max(upright, ss(0.26, 0.42, p))), 0.1, finale);

    // câmera em coordenadas esféricas ao redor do alvo
    let az = mix(0.5, 0.2, ss(0.26, 0.44, p));
    az = mix(az, 1.02, ss(0.58, 0.74, p));
    az = mix(az, 0.5, finale);
    let el = mix(0.1, 0.06, ss(0.26, 0.44, p));
    el = mix(el, 0.3, ss(0.58, 0.74, p));
    el = mix(el, 0.1, finale);
    let dist = mix(17.5, 16, ss(0, 0.3, p));
    dist = mix(dist, 23.5, ss(0.28, 0.5, p));
    dist = mix(dist, 19, ss(0.6, 0.74, p));
    dist = mix(dist, 17.5, finale);
    // lateral: objeto à direita no desktop, centrado no retrato
    let side = mix(-4.3, 0, ss(0.26, 0.42, p));
    side = mix(side, -1.2, ss(0.6, 0.74, p));
    side = mix(side, -4.3, finale);
    side *= 1 - narrow;
    // retrato: no exploded view o conjunto vai para a esquerda e abre espaço aos labels
    if (portrait) side = 1.5 * explode;
    let lift = mix(-0.45, 0.25, ss(0.26, 0.42, p));
    lift = mix(lift, -0.3, ss(0.6, 0.74, p));
    lift = mix(lift, -0.45, finale);
    if (portrait) {
      // abre e fecha no enquadramento da foto vertical (H-07); aproxima no meio
      const near = ss(0.06, 0.2, p) * (1 - finale);
      dist *= mix(mix(2.07, 1.56, near), 1.4, ss(0.28, 0.5, p) * (1 - finale));
      lift -= mix(mix(5.2, 3.1, near), 1.6, ss(0.28, 0.5, p) * (1 - finale));
    } else {
      dist *= 1 + narrow * 0.25;
    }

    this.root.rotation.set(tiltX, 0, tiltZ);
    this.spin.rotation.y = rotY + Math.sin(this.drift) * 0.045;
    this.root.position.y = Math.sin(this.drift * 0.7) * 0.05;

    for (const part of this.parts) {
      part.obj.position.copy(part.base).addScaledVector(part.off, explode);
    }
    this.ghost.visible = ghost > 0.002;
    this.ghostMat.opacity = ghost * 0.5;

    // varredura de luz: o estúdio gira lentamente com o scroll
    this.scene.environmentRotation.y =
      -0.35 + 0.9 * Math.sin(Math.PI * p) + Math.sin(this.drift * 0.5) * 0.06;
    this.scene.environmentIntensity = mix(1, 0.8, ghost) + 0.3 * explode;

    const target = new THREE.Vector3(side, lift, 0);
    const pos = new THREE.Vector3(
      target.x + dist * Math.sin(az) * Math.cos(el),
      target.y + dist * Math.sin(el),
      target.z + dist * Math.cos(az) * Math.cos(el),
    );

    // --- abertura: macro da superfície → revelação -----------------------
    if (this.intro < 1) {
      const k = easeOutExpo(this.intro);
      this.root.updateMatrixWorld(true);
      const m = this.macroAnchor.getWorldPosition(new THREE.Vector3());
      const mPos = m.clone().add(new THREE.Vector3(1.05, 0.5, 1.5));
      pos.lerpVectors(mPos, pos, k);
      target.lerpVectors(m, target, k);
    }

    this.camera.position.copy(pos);
    this.camera.lookAt(target);
    this.renderer.render(this.scene, this.camera);
  }

  /** Projeta as âncoras das peças para pixels (labels HTML da cena 04). */
  project(out: Map<AnchorId, AnchorPoint>) {
    const v = new THREE.Vector3();
    this.anchors.forEach((o, id) => {
      o.getWorldPosition(v).project(this.camera);
      out.set(id, {
        x: (v.x * 0.5 + 0.5) * this.w,
        y: (-v.y * 0.5 + 0.5) * this.h,
        visible: v.z < 1,
      });
    });
  }

  dispose() {
    this.disposed = true;
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    this.envRT.dispose();
    this.renderer.dispose();
  }
}
