// Estadísticas de atención en la universidad con OBJETOS

let atenciones = []; 

let opcion = "";

while (opcion !== "4") {
  opcion = prompt("1. Registrar atención\n2. Ver estadísticas\n3. Transferir asesoría a llamada\n4. Salir");

  if (opcion === "1") {
    let cedula = prompt("Ingrese su cédula:");
    let tipo = prompt("Tipo de atención (llamada / estudiante / directivo):");

    let nueva = {
      cedula: cedula,
      tipo: tipo
    };
    atenciones.push(nueva);
    console.log("Atención registrada.");
  }

  if (opcion === "2") {
    console.log("Cantidad de usuarios atendidos: " + atenciones.length);

    let llamadas = 0;
    let estudiantes = 0;
    let directivos = 0;

    for (let i = 0; i < atenciones.length; i++) {
      if (atenciones[i].tipo === "llamada") llamadas++;
      if (atenciones[i].tipo === "estudiante") estudiantes++;
      if (atenciones[i].tipo === "directivo") directivos++;
    }

    console.log("Llamadas: " + llamadas);
    console.log("Estudiantes: " + estudiantes);
    console.log("Directivos: " + directivos);
  }

  if (opcion === "3") {
    let cedula = prompt("Ingrese la cédula a transferir:");
    let encontrado = false;

    for (let i = 0; i < atenciones.length; i++) {
      if (atenciones[i].cedula === cedula && (atenciones[i].tipo === "estudiante" || atenciones[i].tipo === "directivo")) {
        atenciones[i].tipo = "llamada"; 
        console.log("Atención transferida a llamada.");
        encontrado = true;
      }
    }

    if (!encontrado) {
      console.log("No se encontró una asesoría con esa cédula.");
    }
  }
}
