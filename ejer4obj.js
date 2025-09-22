// Gestión de turnos en el banco con OBJETOS

let banco = {
  cola: [],
  contador: 0
};

let opcion = "";

while (opcion !== "4") {
  opcion = prompt("1. Tomar turno\n2. Llamar cliente\n3. Mostrar cola\n4. Salir");

  if (opcion === "1") {
    banco.contador++;
    banco.cola.push(banco.contador);
    console.log("Se tomó el turno número: " + banco.contador);
  }

  if (opcion === "2") {
    if (banco.cola.length > 0) {
      let siguiente = banco.cola.shift();
      console.log("Cliente con turno " + siguiente + " pase a la ventanilla.");
    } else {
      console.log("No hay clientes en la cola.");
    }
  }

  if (opcion === "3") {
    console.log("Cola de espera: " + banco.cola.join(", "));
    console.log("Turnos dados hasta ahora: " + banco.contador);
  }
}
