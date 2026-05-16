// THREE SCENE

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth/window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({
  canvas:document.querySelector('#bg'),
  alpha:true
});

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

camera.position.z = 30;

// STARS

function addStar(){

  const geometry = new THREE.SphereGeometry(0.25,24,24);

  const material = new THREE.MeshBasicMaterial({
    color:0xffffff
  });

  const star = new THREE.Mesh(geometry,material);

  const [x,y,z] = Array(3)
  .fill()
  .map(()=>THREE.MathUtils.randFloatSpread(200));

  star.position.set(x,y,z);

  scene.add(star);
}

Array(500).fill().forEach(addStar);

// SPACE TRAVEL EFFECT

function moveStars(){

  scene.children.forEach(obj=>{

    obj.position.z += 0.2;

    if(obj.position.z > 50){
      obj.position.z = -100;
    }

  });

}

// 3D ANIME CHARACTER

const loader = new THREE.GLTFLoader();

loader.load(
  'assets/anime-girl.glb',

  function(gltf){

    const model = gltf.scene;

    model.scale.set(10,10,10);

    model.position.set(0,-10,0);

    scene.add(model);

    animateModel(model);

  }
);

// ANIMATE MODEL

function animateModel(model){

  function loop(){

    requestAnimationFrame(loop);

    model.rotation.y += 0.01;

  }

  loop();
}

// MOUSE PARALLAX

document.addEventListener('mousemove',(e)=>{

  const x = (e.clientX/window.innerWidth - 0.5)*2;
  const y = (e.clientY/window.innerHeight - 0.5)*2;

  camera.position.x = x * 5;
  camera.position.y = -y * 5;

});

// MAIN LOOP

function animate(){

  requestAnimationFrame(animate);

  moveStars();

  renderer.render(scene,camera);
}

animate();