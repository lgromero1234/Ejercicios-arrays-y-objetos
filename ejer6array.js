// Sistema de citas médicas con ARRAYS

let citas = [];

let opcion = "";

while (opcion !== "4") {
  opcion = prompt("1. Programar cita\n2. Ver citas\n3. Cancelar cita\n4. Salir");

  if (opcion === "1") {
    let nombre = prompt("Nombre del paciente:");
    let fecha = prompt("Fecha de la cita (dd/mm/aaaa):");
    let hora = prompt("Hora de la cita (hh:mm):");
    let medico = prompt("Nombre del médico:");

    citas.push([nombre, fecha, hora, medico]);
    console.log("Cita programada con éxito.");
  }

  if (opcion === "2") {
    citas.sort(function(a, b) {
      if (a[1] === b[1]) {
        return a[2].localeCompare(b[2]);
      } else {
        return a[1].localeCompare(b[1]);
      }
    });

    console.log("Citas programadas:");
    for (let i = 0; i < citas.length; i++) {
      console.log((i+1) + ". " + citas[i][0] + " - " + citas[i][1] + " " + citas[i][2] + " con " + citas[i][3]);
    }
  }

  if (opcion === "3") {
    let nombre = prompt("Nombre del paciente para cancelar la cita:");
    let nuevaLista = [];

    let cancelada = false;
    for (let i = 0; i < citas.length; i++) {
      if (citas[i][0] === nombre && !cancelada) {
        console.log("Cita de " + nombre + " cancelada.");
        cancelada = true;
      } else {
        nuevaLista.push(citas[i]);
      }
    }

    citas = nuevaLista;
    if (!cancelada) {
      console.log("No se encontró cita con ese nombre.");
    }
  }
}
