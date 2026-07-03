import { step, G } from "./physics.js";
import { sunEarth } from "./scenarios.js";
import { initRenderer, render, resetTrails } from "./renderer.js";
import { initControls } from "./controls.js";

//Valores que los sliders pueden cambiar
const settings = {
  sunMass: 1.989e30, // kg
  earthSpeed: 29885, // m/s  (velocidad INICIAL de la Tierra)
  dt: 3600, // 1 hora en segundos
};

//Se guardan las configuraciones iniciales de masa y velocidad.
let bodies = sunEarth(settings.sunMass, settings.earthSpeed);

//Por cada imagen que se dibuja en pantalla, correr el movimiento 24 veces. Como cada paso es 1 hora, eso hace 24 horas de movimiento por cuerpo.
const STEPS_PER_FRAME = 24;

//Le dice al archivo de renderer generar la escena 3d una vez. La camara, luces y cuerpos.
initRenderer(bodies);

//Funcion para resetear los objetos con sus valores iniciales.
//Limpia el trail
function reset() {
  bodies = sunEarth(settings.sunMass, settings.earthSpeed);
  resetTrails();
}

//Le da los settings y la funcion de reset al archivo de Controls, asi los sliders pueden cambiar cosas
initControls(settings, reset); // conecta los sliders del HTML

//Paso o "Tick" que se ejecuta
function tick() {
  //Bodies[0] es el Sol, copia la masa que se le da al objeto y se le asigna. Para que el slider de masa del sol pueda cambiar
  bodies[0].mass = settings.sunMass;

  //Corre el movimiento segun los steps por frame,
  //Al terminar el for, ha pasado un dia

  for (let i = 0; i < STEPS_PER_FRAME; i++) {
    step(bodies, settings.dt, G);
  }
  render(bodies);
  //Le dice al archivo renderer, aqui es donde termino todo, para que lo dibuje
  requestAnimationFrame(tick);
}

//Una vez termina un tick, empezar otro de inmediatamente
requestAnimationFrame(tick);
