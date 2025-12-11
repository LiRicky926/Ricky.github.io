import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.module.js';
import { Hands } from 'https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js';
import { Camera } from 'https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js';


// ---------- 基本设置 ----------
const canvas = document.getElementById('three-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);


const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);


const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 3, 16);


window.addEventListener('resize', () => {
camera.aspect = window.innerWidth / window.innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(window.innerWidth, window.innerHeight);
});


// 环境光
scene.add(new THREE.AmbientLight(0xffffff, 0.8));


// ---------- 冰蓝色光粒子圣诞树 ----------
function createParticleTree() {
const height = 10;
const layers = 4000;
const positions = new Float32Array(layers * 3);


for (let i = 0; i < layers; i++) {
const t = i / layers;
const y = t * height - height / 2;
const radius = (1 - t) * 3.5 + 0.2 * Math.sin(i * 0.1);
const angle = Math.random() * Math.PI * 2;
const r = radius * (Math.random() * 0.9 + 0.1);


positions[i * 3 + 0] = Math.cos(angle) * r;
positions[i * 3 + 1] = y;
positions[i * 3 + 2] = Math.sin(angle) * r;
}


const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));


const mat = new THREE.PointsMaterial({
size: 0.06,
color: 0x66f0ff,
transparent: true,
opacity: 0.95
});


const pts = new THREE.Points(geo, mat);
scene.add(pts);
return pts;
}
const treeParticles = createParticleTree();


// 小发光球点缀
(function createGlowOrnaments(){
const group = new THREE.Group();
for(let i=0;i<120;i++){
const y = -5 + Math.random()*10;
const radius = (5 - (y+5)) * 0.5 + 0.6;
const angle = Math.random()*Math.PI*2;
const geo = new THREE.SphereGeometry(0.12,8,8);
const mat = new THREE.MeshBasicMaterial({color:0x66f0ff});
const m = new THREE.Mesh(geo, mat);
m.position.set(Math.cos(angle)*radius, y, Math.sin(angle)*radius);
group.add(m);
}
scene.add(group);
console.log('手势光粒子圣诞树相册已启动');