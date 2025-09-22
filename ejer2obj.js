// Gestión de reservas de hotel con OBJETOS

let reservas = []; 

let opcion = "";

while (opcion !== "3") {
  opcion = prompt("1. Hacer reserva\n2. Ver reservas\n3. Salir");

  if (opcion === "1") {
    let nombre = prompt("Nombre de quien reserva:");
    let pais = prompt("País de origen:");
    let tipo = prompt("Tipo de habitación (individual/doble/familiar):");
    let fumador = prompt("¿Fumador? (si/no):");
    let personas = parseInt(prompt("Número de personas:"));
    let mascota = prompt("¿Trae mascota? (si/no):");

    let maxPersonas = 0;
    if (tipo === "individual") maxPersonas = 2;
    if (tipo === "doble") maxPersonas = 4;
    if (tipo === "familiar") maxPersonas = 6;

    if (personas > maxPersonas) {
      console.log("No se puede exceder el límite de personas.");
    } else if (mascota === "si" && tipo !== "familiar") {
      console.log("Solo se aceptan mascotas en habitaciones familiares.");
    } else {
      let reserva = {
        nombre: nombre,
        pais: pais,
        tipo: tipo,
        fumador: fumador,
        personas: personas,
        mascota: mascota
      };
      reservas.push(reserva);
      console.log("Reserva realizada con éxito.");
    }
  }

  if (opcion === "2") {
    console.log("Reservas actuales:");
    for (let i = 0; i < reservas.length; i++) {
      console.log((i+1) + ". " + reservas[i].nombre + " - " + reservas[i].tipo + " (" + reservas[i].personas + " personas)");
    }
    console.log("Total de habitaciones reservadas: " + reservas.length);
  }
}
