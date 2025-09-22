// Simulación de cajero automático con ARRAYS

let clientes = [
  ["123", "1111", 500000], 
  ["456", "2222", 800000]
];

let intentos = 0;
let usuario = null;

while (usuario == null && intentos < 3) {
  let doc = prompt("Ingrese su documento:");
  let pin = prompt("Ingrese su pin:");

  for (let i = 0; i < clientes.length; i++) {
    if (clientes[i][0] === doc && clientes[i][1] === pin) {
      usuario = i;
    }
  }

  if (usuario == null) {
    console.log("Datos incorrectos, intente de nuevo");
    intentos++;
  }
}

if (usuario != null) {
  let opcion = "";
  while (opcion !== "5") {
    opcion = prompt("1. Retiro\n2. Depósito\n3. Transferencia\n4. Consultar saldo\n5. Salir");

    if (opcion === "1") {
      let retiro = parseInt(prompt("Monto a retirar (múltiplo de 50000):"));
      if (retiro % 50000 === 0 && retiro <= clientes[usuario][2]) {
        clientes[usuario][2] -= retiro;
        console.log("Retiro exitoso. Nuevo saldo: " + clientes[usuario][2]);
      } else {
        console.log("Monto inválido o saldo insuficiente.");
      }
    }

    if (opcion === "2") {
      let deposito = parseInt(prompt("Monto a depositar:"));
      clientes[usuario][2] += deposito;
      console.log("Depósito exitoso. Nuevo saldo: " + clientes[usuario][2]);
    }

    if (opcion === "3") {
      let destino = prompt("Documento de la cuenta destino:");
      let monto = parseInt(prompt("Monto a transferir:"));
      let encontrado = false;

      for (let i = 0; i < clientes.length; i++) {
        if (clientes[i][0] === destino) {
          if (clientes[usuario][2] >= monto) {
            clientes[usuario][2] -= monto;
            clientes[i][2] += monto;
            console.log("Transferencia exitosa. Nuevo saldo: " + clientes[usuario][2]);
          } else {
            console.log("Saldo insuficiente.");
          }
          encontrado = true;
        }
      }

      if (!encontrado) {
        console.log("Cuenta destino no encontrada.");
      }
    }

    if (opcion === "4") {
      console.log("Su saldo actual es: " + clientes[usuario][2]);
    }
  }
} else {
  console.log("Demasiados intentos. Adiós.");
}
