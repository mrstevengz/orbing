// Constante de gravitación universal
export const G = 6.674e-11;

//bodies = lista de "cuerpos" que serian objetos con nombre, masa, position (vector) y velocidad (vector)

//Esta funcion calcula la direccion y la fuerza de la atraccion hacia el sol. Retorna un arreglo

export function computeAccelerations(bodies, g) {
  //Lista vacia para llenar las respuestas, una por objeto (cuerpo)
  const accelerations = [];

  //Loop para iterar sobre cada uno de los cuerpos uno a la vez.
  for (let i = 0; i < bodies.length; i++) {
    //BodyA primer cuerpo
    const bodyA = bodies[i];

    //Componentes del vector de fuerza, x, y y z
    let fx = 0;
    let fy = 0;
    let fz = 0;

    //Por cada cuerpoA, revisar cada objeto que puede estar atrayendolo
    for (let j = 0; j < bodies.length; j++) {
      if (i === j) continue; // un cuerpo no se jala a sí mismo
      //Cuerpo B, el cuerpo que esta jalando
      const bodyB = bodies[j];

      //Posicion de cuerpo a - posicion de cuerpo b.

      const dx = bodyB.pos.x - bodyA.pos.x;
      const dy = bodyB.pos.y - bodyA.pos.y;
      const dz = bodyB.pos.z - bodyA.pos.z;

      //Distancia en linea recta entre los dos objetos
      //Se sube cada lado al cuadrado, se suman y se saca raiz.
      const r = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (r === 0) continue; //Si es el mismo punto se salta

      // Ley de gravitacion universal
      const magnitude = (g * bodyA.mass * bodyB.mass) / (r * r);

      //Magnitud multiplicada por el vector unitario de la fecla de direccion, para obtener la direccion de la fuerza
      fx += magnitude * (dx / r);
      fy += magnitude * (dy / r);
      fz += magnitude * (dz / r);
    }

    //Aceleracion de cuerpo = fuerza neta / masa (con direccion)
    accelerations.push({
      x: fx / bodyA.mass,
      y: fy / bodyA.mass,
      z: fz / bodyA.mass,
    });
  }

  return accelerations;
}

//Funcion que mueve un tiempo a la vez
export function step(bodies, dt, g) {
  //Aceleraciones usando posicion actual de los cuerpos
  const accelerations = computeAccelerations(bodies, g);

  // Iterar sobre cada objeto y como cambia su movimiento (usando la funcion anterior)
  for (let i = 0; i < bodies.length; i++) {
    const body = bodies[i];
    const a = accelerations[i];

    // Nueva velocidad: v = v + a * dt
    body.vel.x = body.vel.x + a.x * dt;
    body.vel.y = body.vel.y + a.y * dt;
    body.vel.z = body.vel.z + a.z * dt;

    // Nueva posición:  r = r + v·dt
    body.pos.x = body.pos.x + body.vel.x * dt;
    body.pos.y = body.pos.y + body.vel.y * dt;
    body.pos.z = body.pos.z + body.vel.z * dt;
  }
}
