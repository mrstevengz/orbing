const BASE_SUN_MASS = 1.989e30; // kg, masa real del sol

//Recibe las configuraciones y el boton de resetear
export function initControls(settings, reset) {
  // Referencias a los elementos del HTML (por su id).
  const dtSlider = document.getElementById("dt");
  const dtLabel = document.getElementById("dt-val");
  const massSlider = document.getElementById("mass");
  const massLabel = document.getElementById("mass-val");
  const speedSlider = document.getElementById("speed");
  const speedLabel = document.getElementById("speed-val");

  // Cuando se cambia el slider de tiempo, leer el numero y escribirlo en settings. Actualizarlo a label para leerlo.
  //Divide 3600 para convertir segundos a horas.
  dtSlider.addEventListener("input", () => {
    settings.dt = parseFloat(dtSlider.value);
    dtLabel.textContent = (settings.dt / 3600).toFixed(1) + " h";
  });

  // Slider multiplicador, de 0.1 a 3. Multiplica segun el valor la masa del sol por ese numero y lo guarda en las settings.
  massSlider.addEventListener("input", () => {
    const mult = parseFloat(massSlider.value);
    settings.sunMass = mult * BASE_SUN_MASS;
    massLabel.textContent = mult.toFixed(1) + "×";
  });

  //Slider para velocdad. Guarda el valor en settings y cambia el label. Resetea porque no se puede cambiar la velocidad en medio de un loop
  speedSlider.addEventListener("input", () => {
    settings.earthSpeed = parseFloat(speedSlider.value);
    speedLabel.textContent = Math.round(settings.earthSpeed) + " m/s";
    reset();
  });

  //Boton de reinicio. Se le asigna la funcion reset
  document.getElementById("reset").addEventListener("click", reset);

  //LLenar los labels con sus valores iniciales (en el panel)
  dtLabel.textContent = (settings.dt / 3600).toFixed(1) + " h";
  massLabel.textContent = (settings.sunMass / BASE_SUN_MASS).toFixed(1) + "×";
  speedLabel.textContent = Math.round(settings.earthSpeed) + " m/s";
}
