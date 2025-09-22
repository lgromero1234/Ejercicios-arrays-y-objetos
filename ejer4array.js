// Gestión de turnos en el banco con ARRAYS

let cola = [];
let contador = 0; 
let opcion = "";

while (opcion !== "4") {
  opcion = prompt("1. Tomar turno\n2. Llamar cliente\n3. Mostrar cola\n4. Salir");

  if (opcion === "1") {
    contador++;
    cola.push(contador);
    console.log("Se tomó el turno número: " + contador);
  }

  if (opcion === "2") {
    if (cola.length > 0) {
      let siguiente = cola.shift(); 
      console.log("Cliente con turno " + siguiente + " pase a la ventanilla.");
    } else {
      console.log("No hay clientes en la cola.");
    }
  }

  if (opcion === "3") {
    console.log("Cola de espera: " + cola.join(", "));
    console.log("Turnos dados hasta ahora: " + contador);
  }
}
