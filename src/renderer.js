import * as THREE from "three";
//OrbitControls deja girar la pantalla
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

//SCALE encoge las distancias reales. (150 billones) y las hace pequeñas asi la pantalla puede renderizarlas
const SCALE = 30 / 1.5e11;
const MAX_TRAIL = 700; // largo del rastro

//Propiedades visuales de los cuerpos. Se le da una textura, un radio y un color para el trail
const LOOK = {
  Sol: {
    radius: 5,
    color: 0xffcc33,
    glow: true,
    texture:
      "https://cdn.jsdelivr.net/gh/jeromeetienne/threex.planets/images/sunmap.jpg",
  },
  Tierra: {
    radius: 1,
    texture:
      "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets/earth_atmos_2048.jpg",
    trailColor: 0x66ccff,
  },
  Marte: {
    radius: 0.8,
    texture:
      "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets/mars_1024.jpg",
    trailColor: 0xff6633,
  },
};

//Aqui se van a almacenar las principales configuraciones ded THREE.js
let scene, camera, renderer, controls;

const meshes = []; //Esfera de cada cuerpo
const trails = []; // Puntos del rastro por cuerpo
const trailLines = []; // Linea del rastro por cuerpo
//Carga las texturas de links
const textureLoader = new THREE.TextureLoader();

//Renderiza los cuerpos.
export function initRenderer(bodies) {
  //Crea un nuevo mundo 3D para insertar objetos
  scene = new THREE.Scene();

  //Wallpaper, establece el fondo a la foto que se desea
  const cubeLoader = new THREE.CubeTextureLoader();

  scene.background = cubeLoader
    .setPath("https://threejs.org/examples/textures/cube/MilkyWay/")
    .load([
      //Se cargan muchas fotos para verlas al girar en 3d, 6 fotos representan las 6 paredes del cubo donde se encuentran
      "dark-s_px.jpg",
      "dark-s_nx.jpg",
      "dark-s_py.jpg",
      "dark-s_ny.jpg",
      "dark-s_pz.jpg",
      "dark-s_nz.jpg",
    ]);

  //Crea la perspectiva de la camara, donde se empieza.
  camera = new THREE.PerspectiveCamera(
    //60 es la anchura de la vista (normal-fisheye)
    60,
    //Matchea la resoluciones de las imagenes con el tamaño de la pantalla
    window.innerWidth / window.innerHeight,
    //Solo dibujar valores que se encuentren afuera de 0.1 y 1000
    0.1,
    1000,
  );
  //Posicion inicial de la camara, se establece un poco arriba y de frente, y mirando hacia el centro(sol)
  camera.position.set(0, 25, 85);
  camera.lookAt(0, 0, 0);

  //REVISAR ESTO
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  //Controles de mouse para girar la camara
  controls = new OrbitControls(camera, renderer.domElement);

  //Se agregan dos luces, la primera es una luz blanca que se pone en el centro (el sol).
  //La segunda luz es un glow para que los planetas no sean negros
  scene.add(new THREE.PointLight(0xffffff, 2.5, 0, 0));
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));

  // Iterar sobre cada objeto y construir el objeto
  //Look abre el "closet" y busca el objeto y sus texturas por nombre
  for (let i = 0; i < bodies.length; i++) {
    const body = bodies[i];
    const look = LOOK[body.name] || { radius: 1, color: 0xffffff };

    //Crear la forma de la esfera
    const geometry = new THREE.SphereGeometry(look.radius, 32, 32);

    //Iteracion para construir las texturas de los planetas

    //Seccion que decide la textura de el cuerpo. MeshBasic ignora la luz, MeshStandard reacciona a la luz
    let material;
    if (look.glow) {
      //Si el objeto brilla (el sol) usar una textura que ignora todas las luces (el sol no deberia tener un lado oscuro, ya que es la luz)
      if (look.texture) {
        const tex = textureLoader.load(look.texture);
        tex.colorSpace = THREE.SRGBColorSpace;
        material = new THREE.MeshBasicMaterial({ map: tex });
      } else {
        //Si falla la textura y no se le asigna, usar un color standard.
        material = new THREE.MeshBasicMaterial({ color: look.color });
      }
    } else if (look.texture) {
      //Si no brilla, cargar la textura
      const tex = textureLoader.load(look.texture);
      tex.colorSpace = THREE.SRGBColorSpace;
      //Asignarle la textura
      material = new THREE.MeshStandardMaterial({ map: tex });
    } else {
      //Si no carga la textura, asignarle un color
      material = new THREE.MeshStandardMaterial({ color: look.color });
    }

    //Combinar la forma y textura en una esfera terminada
    const mesh = new THREE.Mesh(geometry, material);
    //Agregarla a la escena
    scene.add(mesh);
    meshes.push(mesh);

    //Crear un rastro para cada objeto
    trails.push([]);
    //Trail mat son los puntos
    const trailMat = new THREE.LineBasicMaterial({
      color: look.trailColor || 0x444444,
    });
    //Trail line dibuja la linea basada en estos puntos
    const trailLine = new THREE.Line(new THREE.BufferGeometry(), trailMat);

    //Agregar el trail al objeto
    scene.add(trailLine);
    trailLines.push(trailLine);
  }

  //Iniciar los cuerpos en sus posiciones iniciales una vez
  render(bodies);
}

//Funcion que renderiza por cada paso de steps
export function render(bodies) {
  for (let i = 0; i < bodies.length; i++) {
    // Posicion en pantalla (posicion * escala (30))
    const x = bodies[i].pos.x * SCALE;
    const y = bodies[i].pos.y * SCALE;
    const z = bodies[i].pos.z * SCALE;

    //Mueve cada esfera al lugar en x, y & z
    meshes[i].position.x = x;
    meshes[i].position.y = y;
    meshes[i].position.z = z;

    // Agregar un trail para cada posicion
    trails[i].push(new THREE.Vector3(x, y, z));
    //Si se pasa del  max trail, se quita el mas viejo
    if (trails[i].length > MAX_TRAIL) {
      trails[i].shift(); // quita el más viejo → estela de largo fijo
    }

    //
    trailLines[i].geometry.setFromPoints(trails[i]);
  }
  controls.update();
  renderer.render(scene, camera);
}

// Borra todos los rastros (se usa al reiniciar la simulación).
export function resetTrails() {
  for (let i = 0; i < trails.length; i++) {
    trails[i].length = 0; // vacía el arreglo de puntos de ese cuerpo
    trailLines[i].geometry.setFromPoints([]); // borra la línea en pantalla
  }
}
