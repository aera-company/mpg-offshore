"use client";

// V05 · Hero protagonist. Propulsor azimutal com tubulão (ducted azimuth
// thruster) modelado em código. Modelo CONCEITUAL: não representa um produto,
// fabricante ou SKU específico. Luz de estúdio clara, pintura acetinada,
// hélice em bronze níquel-alumínio, anel de giro em azul cobalto.
//
// Performance (CLAUDE.md): rAF único, nada de React state por quadro, DPR <= 2,
// pausa fora da tela e com a aba oculta, quadro estático em reduced motion.

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type Props = {
  className?: string;
  /** Desloca o objeto para a direita do quadro (fração da largura). */
  shift?: number;
  /** Elemento cujo scroll dirige a vista explodida (0 → 1 ao sair da tela). */
  scrollTarget?: React.RefObject<HTMLElement | null>;
};

const PAINT = "#cdd2d7";
const COBALT = "#123DA0";

function lathe(points: [number, number][], segments = 96) {
  const g = new THREE.LatheGeometry(
    points.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  );
  g.computeVertexNormals();
  return g;
}

/** Pá de hélice tipo Kaplan (ponta larga, para tubulão), com espessura real. */
function bladeGeometry(theta0: number) {
  const nr = 22;
  const nc = 16;
  const r0 = 0.4;
  const r1 = 0.965;
  const P = 1.25; // passo
  const pos: number[] = [];
  const idx: number[] = [];
  const layer = (side: 1 | -1) => {
    for (let i = 0; i <= nr; i++) {
      const u = i / nr;
      const r = r0 + (r1 - r0) * u;
      const chord = 0.46 + 0.42 * Math.pow(u, 0.8);
      const phi = Math.atan(P / (2 * Math.PI * r));
      const skew = 0.22 * u * u;
      const thick = 0.05 * (1 - 0.75 * u);
      for (let j = 0; j <= nc; j++) {
        const v = j / nc;
        const s = (v - 0.5) * chord;
        // seção com espessura máxima a 40% da corda
        const prof = Math.sin(Math.PI * Math.pow(v, 0.75));
        const t = side * 0.5 * thick * prof;
        const th = theta0 + skew + (s * Math.cos(phi)) / r - (t * Math.sin(phi)) / r;
        const y = s * Math.sin(phi) + t * Math.cos(phi);
        pos.push(r * Math.cos(th), y, r * Math.sin(th));
      }
    }
  };
  layer(1);
  layer(-1);
  const row = nc + 1;
  const off = (nr + 1) * row;
  for (let i = 0; i < nr; i++) {
    for (let j = 0; j < nc; j++) {
      const a = i * row + j;
      const b = a + row;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
      idx.push(off + a, off + a + 1, off + b, off + b, off + a + 1, off + b + 1);
    }
  }
  // borda da ponta (fecha as duas faces)
  for (let j = 0; j < nc; j++) {
    const a = nr * row + j;
    idx.push(a, a + 1, off + a, off + a, a + 1, off + a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const m = mergeVertices(g, 1e-5);
  m.computeVertexNormals();
  return m;
}

/** Perfil aerodinâmico (gota) para a coluna de giro. */
function strutShape(chord: number, width: number) {
  const s = new THREE.Shape();
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const x = i / n;
    const yt = 5 * width * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
    const px = (x - 0.4) * chord;
    if (i === 0) s.moveTo(px, yt);
    else s.lineTo(px, yt);
  }
  for (let i = n; i >= 0; i--) {
    const x = i / n;
    const yt = 5 * width * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
    s.lineTo((x - 0.4) * chord, -yt);
  }
  return s;
}

function softShadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(16,24,32,0.34)");
  g.addColorStop(0.45, "rgba(16,24,32,0.12)");
  g.addColorStop(1, "rgba(16,24,32,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function ThrusterScene({ className, shift = 0.2, scrollTarget }: Props) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = wrap.current;
    if (!host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      host.dataset.fallback = "1";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.82;

    const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
    camera.position.set(9.4, 1.85, 12.3);
    const target = new THREE.Vector3(0.35, 1.2, 0);

    // ---------- materiais
    const paint = new THREE.MeshPhysicalMaterial({
      color: PAINT, metalness: 0.15, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.22,
    });
    const paintDark = new THREE.MeshPhysicalMaterial({
      color: "#aab1b8", metalness: 0.2, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.3,
    });
    const steel = new THREE.MeshPhysicalMaterial({ color: "#c3c8cd", metalness: 1, roughness: 0.26 });
    const steelDark = new THREE.MeshPhysicalMaterial({ color: "#6d757d", metalness: 1, roughness: 0.35 });
    const bronze = new THREE.MeshPhysicalMaterial({
      color: "#c29a5e", metalness: 1, roughness: 0.2, clearcoat: 0.25, clearcoatRoughness: 0.2,
      side: THREE.DoubleSide,
    });
    const cobalt = new THREE.MeshPhysicalMaterial({
      color: COBALT, metalness: 0.25, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12,
    });

    const cast = (m: THREE.Mesh) => {
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    };

    // ---------- conjunto (gira em azimute em torno do eixo vertical)
    const unit = new THREE.Group();
    scene.add(unit);

    // Gôndola (pod) e hub, construídos no eixo Y e deitados no eixo X.
    const axial = new THREE.Group();
    axial.rotation.z = -Math.PI / 2;
    unit.add(axial);

    const pod = cast(
      new THREE.Mesh(
        lathe([
          [0, -2.05], [0.16, -2.0], [0.3, -1.88], [0.42, -1.66], [0.5, -1.38], [0.55, -1.02],
          [0.57, -0.5], [0.57, 0.55], [0.545, 0.9], [0.5, 1.12], [0.44, 1.28], [0.42, 1.3],
        ]),
        paint,
      ),
    );
    axial.add(pod);

    // costura de fabricação no pod (anel fino)
    const seam = new THREE.Mesh(new THREE.TorusGeometry(0.572, 0.008, 8, 128), paintDark);
    seam.rotation.x = Math.PI / 2;
    seam.position.y = -0.35;
    axial.add(seam);

    // Tubulão (Kort nozzle): perfil fechado em torno do eixo.
    const nozzleGroup = new THREE.Group();
    axial.add(nozzleGroup);
    const nozzleOuter = cast(
      new THREE.Mesh(
        lathe([
          [1.17, 1.12], [1.24, 1.18], [1.29, 1.34], [1.3, 1.55], [1.27, 1.85], [1.2, 2.12], [1.11, 2.36], [1.075, 2.4],
        ]),
        paint,
      ),
    );
    const nozzleInner = cast(
      new THREE.Mesh(
        lathe([
          [1.075, 2.4], [1.035, 2.36], [1.005, 2.12], [0.992, 1.85], [0.995, 1.6], [1.02, 1.36], [1.08, 1.2], [1.17, 1.12],
        ]),
        new THREE.MeshPhysicalMaterial({ color: "#b9bec4", metalness: 1, roughness: 0.3, side: THREE.DoubleSide }),
      ),
    );
    nozzleGroup.add(nozzleOuter, nozzleInner);
    // lábio frontal em cobalto, linha fina
    const lip = new THREE.Mesh(new THREE.TorusGeometry(1.205, 0.022, 12, 160), cobalt);
    lip.rotation.x = Math.PI / 2;
    lip.position.y = 1.15;
    nozzleGroup.add(lip);

    // Ânodos de sacrifício no costado do tubulão + linha de painel.
    const anodeGeo = new THREE.BoxGeometry(0.16, 0.34, 0.07);
    const anodeMat = new THREE.MeshPhysicalMaterial({ color: "#8d9399", metalness: 0.6, roughness: 0.55 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const an = new THREE.Mesh(anodeGeo, anodeMat);
      an.position.set(Math.cos(a) * 1.3, 1.62, Math.sin(a) * 1.3);
      an.rotation.y = -a;
      an.castShadow = true;
      nozzleGroup.add(an);
    }
    const panel = new THREE.Mesh(new THREE.TorusGeometry(1.296, 0.006, 6, 160), paintDark);
    panel.rotation.x = Math.PI / 2;
    panel.position.y = 1.95;
    nozzleGroup.add(panel);
    // Anel de vedação entre pod e hub.
    const seal = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.018, 10, 96), steelDark);
    seal.rotation.x = Math.PI / 2;
    seal.position.y = 1.29;
    axial.add(seal);

    // Estatores: suportes entre gôndola e tubulão.
    // placa radial: x = raio, y = corda (eixo), z = espessura
    const statorGeo = new THREE.BoxGeometry(0.5, 0.36, 0.05);
    for (const a of [0.35, Math.PI - 0.35, Math.PI * 1.5]) {
      const s = cast(new THREE.Mesh(statorGeo, paint));
      const r = 0.78;
      s.position.set(Math.cos(a) * r, 1.32, Math.sin(a) * r);
      s.rotation.y = -a;
      nozzleGroup.add(s);
    }

    // Hélice: hub + 4 pás. Gira no eixo local Y.
    const propGroup = new THREE.Group();
    axial.add(propGroup);
    const propSpin = new THREE.Group();
    propGroup.add(propSpin);
    const hub = cast(
      new THREE.Mesh(
        lathe([[0.42, 1.3], [0.43, 1.45], [0.43, 1.78], [0.39, 1.98], [0.3, 2.14], [0.17, 2.24], [0.05, 2.28], [0, 2.285]]),
        bronze,
      ),
    );
    propSpin.add(hub);
    for (let b = 0; b < 4; b++) {
      const blade = cast(new THREE.Mesh(bladeGeometry((b * Math.PI) / 2), bronze));
      blade.position.y = 1.72;
      propSpin.add(blade);
    }

    // Coluna vertical (perna), perfil de gota, saindo do topo do pod.
    const legGeo = new THREE.ExtrudeGeometry(strutShape(1.5, 0.24), {
      depth: 2.25, bevelEnabled: false, curveSegments: 48,
    });
    legGeo.rotateX(-Math.PI / 2);
    const leg = cast(new THREE.Mesh(legGeo, paint));
    leg.position.set(-0.05, 0.38, 0);
    unit.add(leg);

    // Flange de base da perna sobre o pod.
    const legBase = cast(
      new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.74, 0.12, 64, 1, false), steel),
    );
    legBase.scale.set(1.05, 1, 0.42);
    legBase.position.set(0.05, 0.5, 0);
    unit.add(legBase);

    // Aleta inferior (skeg).
    const skegGeo = new THREE.ExtrudeGeometry(strutShape(1.0, 0.1), { depth: 0.62, bevelEnabled: false });
    skegGeo.rotateX(Math.PI / 2);
    const skeg = cast(new THREE.Mesh(skegGeo, paint));
    skeg.position.set(0.55, -0.42, 0);
    unit.add(skeg);

    // Anel de giro (slewing ring) em cobalto + parafusos + coluna superior.
    const ringY = 2.66;
    const ring = cast(new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.16, 0.2, 128), cobalt));
    ring.position.y = ringY;
    unit.add(ring);
    const flange = cast(new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.08, 0.14, 128), steel));
    flange.position.y = ringY - 0.17;
    unit.add(flange);
    const bolts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 12), steelDark, 36);
    const tmp = new THREE.Object3D();
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      tmp.position.set(Math.cos(a) * 1.06, ringY + 0.12, Math.sin(a) * 1.06);
      tmp.updateMatrix();
      bolts.setMatrixAt(i, tmp.matrix);
    }
    unit.add(bolts);
    const column = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 3.2, 96), paint));
    column.position.y = ringY + 0.1 + 1.6;
    unit.add(column);
    const collar = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.12, 96), paintDark));
    collar.position.y = ringY + 0.62;
    unit.add(collar);

    // Sombra de contato suave (estúdio).
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.5, 4.2),
      new THREE.MeshBasicMaterial({ map: softShadowTexture(), transparent: true, depthWrite: false }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0.35, -1.55, 0);
    scene.add(shadow);

    // Luz principal (janela lateral alta) + preenchimento.
    const key = new THREE.DirectionalLight("#fffaf2", 2.4);
    key.position.set(-5, 8, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -5;
    key.shadow.camera.right = 5;
    key.shadow.camera.top = 5;
    key.shadow.camera.bottom = -5;
    key.shadow.bias = -0.0004;
    key.shadow.radius = 6;
    scene.add(key);
    const rim = new THREE.DirectionalLight("#e8eef7", 1.1);
    rim.position.set(6, 3, -6);
    scene.add(rim);

    // ---------- tamanho
    let w = 1;
    let h = 1;
    const resize = () => {
      w = host.clientWidth || 1;
      h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Em telas estreitas o objeto volta ao centro.
      const s = w < 900 ? 0 : shift;
      camera.setViewOffset(w, h, -w * s, 0, w, h);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // ---------- interação
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX / window.innerWidth) * 2 - 1;
      tmy = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let explode = 0;
    let tExplode = 0;
    const readScroll = () => {
      const el = scrollTarget?.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height * 0.75)));
      tExplode = p;
    };
    window.addEventListener("scroll", readScroll, { passive: true });
    readScroll();

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) loop();
    });
    io.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;
    let t = 0;
    const BASE_YAW = -0.3;

    const draw = () => {
      // vista explodida: hélice e tubulão avançam no eixo
      const e = explode;
      propGroup.position.y = 1.05 * e;
      nozzleGroup.position.y = 0.55 * e;
      unit.rotation.y = BASE_YAW + Math.sin(t * 0.42) * 0.16 + mx * 0.1;
      unit.rotation.x = my * 0.025;
      unit.position.y = Math.sin(t * 0.6) * 0.025;
      camera.position.set(9.4, 1.85 + e * 0.5, 12.3 - e * 0.6);
      camera.lookAt(target);
      renderer.render(scene, camera);
    };

    const loop = () => {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(() => {
        const dt = Math.min(clock.getDelta(), 0.05);
        t += dt;
        mx += (tmx - mx) * 0.04;
        my += (tmy - my) * 0.04;
        explode += (tExplode - explode) * 0.08;
        propSpin.rotation.y -= dt * 0.55;
        draw();
        loop();
      });
    };

    const onVis = () => {
      if (!document.hidden) {
        clock.getDelta();
        loop();
      }
    };
    document.addEventListener("visibilitychange", onVis);

    const ro2 = new ResizeObserver(() => draw());
    if (reduced) {
      draw();
      ro2.observe(host);
    } else {
      loop();
    }
    host.dataset.ready = "1";

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      ro2.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", readScroll);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [shift, scrollTarget]);

  return <div ref={wrap} className={className} aria-hidden="true" />;
}
