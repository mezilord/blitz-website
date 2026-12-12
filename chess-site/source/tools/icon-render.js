// Renders each service's chess piece with the real engine geometry + shader,
// on a transparent background, so the site icons match the 3D scene.
import * as THREE from 'three';
import { buildPieceGeometries, buildDetailGeometry } from '../../src/blitz-chess/pieces.js';
import { pieceVertex, pieceFragment } from '../../src/blitz-chess/shaders.js';

const P = new URLSearchParams(location.search);
const W = +P.get('w') || 480, H = +P.get('h') || 600;
const COUNT = +P.get('n') || 14000, SIZE = +P.get('s') || 2.6, ELEV = +(P.get('e') || 0.32), OPA = +(P.get('o') || 1), HQ = +(P.get('hq') || 1);
const pal = { dark: '#8E2F0A', mid: '#EC5A1B', light: '#FF9A5E' };

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H); renderer.setClearColor(0x000000, 0);
document.body.appendChild(renderer.domElement);
const mask = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); mask.needsUpdate = true;
const geos = buildPieceGeometries(1);
const light = new THREE.Vector3(-0.62, 0.66, 0.42).normalize();

window.renderPiece = (type, yaw = 0) => {
  const scene = new THREE.Scene();
  const geo = type === 'Q' ? geos.Q : buildDetailGeometry(type, COUNT);
  const sc = type === 'Q' ? HQ : 1;
  geo.computeBoundingBox();
  const bb = geo.boundingBox, ctr = new THREE.Vector3(); bb.getCenter(ctr);
  const h = bb.max.y - bb.min.y, w = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
  const cam = new THREE.PerspectiveCamera(22, W / H, 0.05, 100);
  const FH = +(P.get('fh') || 2.0);           // shared world height for every piece
  const fit = FH;
  ctr.y = bb.min.y + FH * 0.42;                // same base line for all pieces
  const dist = fit / (2 * Math.tan(THREE.MathUtils.degToRad(11)));
  const dir = new THREE.Vector3(0, ELEV, 1).normalize();
  cam.position.copy(ctr).addScaledVector(dir, dist); cam.lookAt(ctr);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uFogNear: { value: 50 }, uFogFar: { value: 80 }, uMask: { value: mask }, uRes: { value: new THREE.Vector2(W, H) }, uMaskAmt: { value: 0 },
      uTime: { value: 0 }, uIdle: { value: 0 }, uForm: { value: 1 }, uPixelRatio: { value: 1 }, uFocusDist: { value: dist }, uDof: { value: 0 },
      uSize: { value: SIZE * (4.8 / dist) ** -1 * 1.0 }, uLight: { value: light }, uDissolve: { value: 0 }, uEmph: { value: 0 }, uOpacity: { value: OPA },
      uDark: { value: new THREE.Color(pal.dark) }, uMid: { value: new THREE.Color(pal.mid) }, uLightCol: { value: new THREE.Color(pal.light) },
    },
    vertexShader: pieceVertex, fragmentShader: pieceFragment, transparent: true, depthWrite: false,
  });
  // point size in the shader is clamped by 4.8/dist; undo so SIZE is in pixels at this framing
  mat.uniforms.uSize.value = SIZE / Math.min(1.25, Math.max(0.6, 4.8 / dist));
  const pts = new THREE.Points(geo, mat);
  pts.rotation.y = yaw; pts.scale.setScalar(sc);
  pts.position.sub(new THREE.Vector3(0, 0, 0));
  scene.add(pts);
  renderer.render(scene, cam);
  return renderer.domElement.toDataURL('image/png');
};
window.ready = true;
