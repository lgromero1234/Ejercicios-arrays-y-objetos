// Sistema de citas médicas con OBJETOS

let citas = [];

let opcion = "";

while (opcion !== "4") {
  opcion = prompt("1. Programar cita\n2. Ver citas\n3. Cancelar cita\n4. Salir");

  if (opcion === "1") {
    let nombre = prompt("Nombre del paciente:");
    let fecha = prompt("Fecha de la cita (dd/mm/aaaa):");
    let hora = prompt("Hora de la cita (hh:mm):");
    let medico = prompt("Nombre del médico:");

    let cita = { paciente: nombre, fecha: fecha, hora: hora, medico: medico };
    citas.push(cita);
    console.log("Cita programada con éxito.");
  }

  if (opcion === "2") {

    citas.sort(function(a, b) {
      if (a.fecha === b.fecha) {
        return a.hora.localeCompare(b.hora);
      } else {
        return a.fecha.localeCompare(b.fecha);
      }
    });

    console.log("Citas programadas:");
    for (let i = 0; i < citas.length; i++) {
      console.log((i+1) + ". " + citas[i].paciente + " - " + citas[i].fecha + " " + citas[i].hora + " con " + citas[i].medico);
    }
  }

  if (opcion === "3") {
    let nombre = prompt("Nombre del paciente para cancelar la cita:");
    let nuevaLista = [];
    let cancelada = false;

    for (let i = 0; i < citas.length; i++) {
      if (citas[i].paciente === nombre && !cancelada) {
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
