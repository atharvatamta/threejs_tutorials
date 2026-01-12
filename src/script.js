import * as THREE from "three"; //importing threejs library
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"; //importing orbit controls from threejs examples
import * as dat from "dat.gui"; //importing dat.gui library

const gui = new dat.GUI(); //creating instance of dat.GUI
import galaxy from "./stars.jpg"
import stars from "./stars.jpg"

const renderer = new THREE.WebGLRenderer({antialias: true}); //tool 3js uses to allocate space on webpage to animate and create stuff
renderer.setSize(window.innerWidth, window.innerHeight); //setting size of renderer to full screen
document.body.appendChild(renderer.domElement); //adding renderer to webpage
const scene = new THREE.Scene(); //creating instance of scene
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
); //creating instance of camera
 // =========enabling shadows========
renderer.shadowMap.enabled = true; //enabling shadow map in renderer
  renderer.outputColorSpace = THREE.SRGBColorSpace;




//========adding orbit controls to camera========
const controls = new OrbitControls(camera, renderer.domElement); //creating instance of orbit controls
camera.position.z= 10; // moving camera aout a little bit
camera.position.y=1;
camera.position.x=1
const axesHelper = new THREE.AxesHelper(6); //creating axes helper to visualize axes
scene.add(axesHelper); //adding axes helper to scene
controls.update()

const planeGeometry = new THREE.PlaneGeometry(10,10); //creating instance of PlaneGeometry class
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff,
  side:THREE.DoubleSide }); // creating material for planeGeometry
const plane = new THREE.Mesh(planeGeometry,planeMaterial); // creating mesh by combining geometry and material  
scene.add(plane);
plane.rotation.x = -0.5 * Math.PI ; // rotating plane to make it horizontal
plane.receiveShadow = true; //enabling plane to receive shadows


const boxGeometry = new THREE.BoxGeometry(); //creating instane of BoxGeometry class
const boxMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 }); // creating material for boxGeometry
const box = new THREE.Mesh(boxGeometry,boxMaterial); // creating mesh by combining geometry and material  
scene.add(box); // adding box mesh to scene

const sphereGeometry = new THREE.SphereGeometry(1,100,100); //creating instance of SphereGeometry class
const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0xff9000,
  wireframe:false
 }); // creating material for sphereGeometry
const sphere = new THREE.Mesh(sphereGeometry,sphereMaterial); // creating mesh by combining geometry and material  
scene.add(sphere);
sphere.position.set(-1,5,1)
sphere.castShadow = true; //enabling sphere to cast shadows


const gridHelper = new THREE.GridHelper(10,10); //creating grid helper to visualize grid
scene.add(gridHelper); //adding grid helper to scene

//=====set background color of scene=====
// scene.background = new THREE.Color(0xadd8e6);
//or
// renderer.setClearColor(0xffea00); //setting background color of scene

//=====set background texture of scene =====
// const textureLoader = new THREE.TextureLoader();
// // const bgTexture = textureLoader.load(galaxy);
// const cubeTextureLoader = new THREE.CubeTextureLoader();
// scene.background = cubeTextureLoader.load([
//   galaxy,
//   stars,
//   stars,
//   stars,
//   galaxy,
//   galaxy
// ]);
// bgTexture.colorSpace = THREE.SRGBColorSpace;
// scene.background = bgTexture;

const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load(galaxy);

texture.mapping = THREE.EquirectangularReflectionMapping;
texture.colorSpace = THREE.SRGBColorSpace;

scene.background = texture;
 // adding a second cube and setting its texture

 const box2Geometry = new THREE.BoxGeometry(1,1,1);
 const box2Material = new THREE.MeshStandardMaterial();
 const boxSecond = new THREE.Mesh(box2Geometry,box2Material);
 boxSecond.material.map = textureLoader.load(stars);
 scene.add(boxSecond);
boxSecond.position.set(2,2,1);
boxSecond.castShadow = true;

 // =======cube texture loader========
// const cubeTextureLoader = new THREE.CubeTextureLoader();
// scene.background = cubeTextureLoader.load([
//   galaxy,
//   galaxy,
//   galaxy,
//   galaxy,
//   galaxy,
//   galaxy
// ]);


//========adding lights========
const ambientLight = new THREE.AmbientLight(0xffffff,.2); //creating ambient light 
scene.add(ambientLight);
// const directionalLight = new THREE.DirectionalLight(0xffffff,5);
// scene.add(directionalLight);
// //add a directional light helper to visualize direction of light
// const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight,.2);

// scene.add(directionalLightHelper);
// directionalLight.position.set(-13,15,0);
// directionalLight.castShadow = true; //enabling directional light to cast shadows
// const dLightHelper = new THREE.CameraHelper(directionalLight.shadow.camera); //creating camera helper to visualize shadow camera of directional light
// scene.add(dLightHelper); //adding camera helper to scene
// directionalLight.shadow.camera.bottom = -1; //setting top plane of shadow camera

//==spotlight==
const spotLight = new THREE.SpotLight(0xffffff,5);
const spotLightHelper = new THREE.SpotLightHelper(spotLight);
scene.add(spotLight);
scene.add(spotLightHelper);
spotLight.position.set(0,6,0);
spotLight.castShadow = true;
spotLight.angle = 0.69;

//=======creating gui controls=======
let step = 0;
 //creating instance of dat.GUI
const options = {
  sphereColor: "#209d33",
  wireframe:false,
  speed : 0.00,
  planeColor : "#c91bff",
  angle:0.69,
  penumbra:0.4,
  intensity:50
};
gui.addColor(options,'sphereColor').onChange(function(e){
  sphere.material.color.setStyle(e);
});
gui.addColor(options,'planeColor').onChange(function(e){
  plane.material.color.setStyle(e);
});

gui.add(options,'wireframe').onChange(function(e){
  sphere.material.wireframe = e;
});
gui.add(options,"speed",0,0.1);
gui.add(options,"angle",0.2,0.8);
gui.add(options,"penumbra",0,0.6);
gui.add(options,"intensity",0,115);


function animate(time){
  // box.rotation.x = time/1000;
  // box.rotation.y = time/1000;
  box.rotation.z = time/1000;
  renderer.render(scene, camera); //rendering scene with camera
  step += options.speed;
  sphere.position.y =2 *Math.abs(Math.cos(step))
  spotLight.angle = options.angle;
  spotLight.penumbra = options.penumbra;
  spotLight.intensity = options.intensity;
  spotLightHelper.update();

}

renderer.setAnimationLoop(animate);