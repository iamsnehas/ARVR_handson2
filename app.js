import * as THREE from 'three';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth,window.innerHeight);
document.getElementById("canvas-container").appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshNormalMaterial();
const cube = new THREE.Mesh(geometry,material);

scene.add(cube);

function degToRad(d){
return d*Math.PI/180;
}

tx.oninput = e => cube.position.x = e.target.value;
ty.oninput = e => cube.position.y = e.target.value;
tz.oninput = e => cube.position.z = e.target.value;

rx.oninput = e => cube.rotation.x = degToRad(e.target.value);
ry.oninput = e => cube.rotation.y = degToRad(e.target.value);
rz.oninput = e => cube.rotation.z = degToRad(e.target.value);

scale.oninput = e =>{
let s = e.target.value;
cube.scale.set(s,s,s);
}

function animate(){
requestAnimationFrame(animate);
renderer.render(scene,camera);
}

animate();