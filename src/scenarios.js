// Datos Iniciales:
//   masa del Sol          = 1.989×10³⁰ kg
//   masa de la Tierra     = 5.972×10²⁴ kg
//   distancia Sol–Tierra  = 150×10⁹ m
//   velocidad de la Tierra= 29 885 m/s

//Consiste de un arreglo de "cuerpos" (tierra, sol marte, etc)
//Es una funcion porque se necesita una copia cada vez que se reinicia la simulacion, ya que la posicion y velocidad en el lugar cambian
export function sunEarth(sunMass = 1.989e30, earthSpeed = 29885) {
  return [
    {
      name: "Sol",
      mass: sunMass,
      pos: { x: 0, y: 0, z: 0 },
      vel: { x: 0, y: 0, z: 0 },
    },
    {
      name: "Tierra",
      mass: 5.972e24,
      pos: { x: 150e9, y: 0, z: 0 },
      vel: { x: 0, y: earthSpeed, z: 0 },
    },
    {
      name: "Marte",
      mass: 6.4171e23,
      pos: { x: 2.279e11, y: 0, z: 0 },
      vel: { x: 0, y: 24077, z: 0 },
    },
  ];
}
