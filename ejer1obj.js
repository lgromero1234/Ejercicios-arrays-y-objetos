// Simulación de cajero automático con OBJETOS

let clientes = [
  { documento: "123", pin: "1111", saldo: 500000 },
  { documento: "456", pin: "2222", saldo: 800000 }
];

let intentos = 0;
let usuario = null;

while (usuario == null && intentos < 3) {
  let doc = prompt("Ingrese su documento:");
  let pin = prompt("Ingrese su pin:");

  for (let i = 0; i < clientes.length; i++) {
    if (clientes[i].documento === doc && clientes[i].pin === pin) {
      usuario = clientes[i];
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
      if (retiro % 50000 === 0 && retiro <= usuario.saldo) {
        usuario.saldo -= retiro;
        console.log("Retiro exitoso. Nuevo saldo: " + usuario.saldo);
      } else {
        console.log("Monto inválido o saldo insuficiente.");
      }
    }

    if (opcion === "2") {
      let deposito = parseInt(prompt("Monto a depositar:"));
      usuario.saldo += deposito;
      console.log("Depósito exitoso. Nuevo saldo: " + usuario.saldo);
    }

    if (opcion === "3") {
      let destino = prompt("Documento de la cuenta destino:");
      let monto = parseInt(prompt("Monto a transferir:"));
      let encontrado = false;

      for (let i = 0; i < clientes.length; i++) {
        if (clientes[i].documento === destino) {
          if (usuario.saldo >= monto) {
            usuario.saldo -= monto;
            clientes[i].saldo += monto;
            console.log("Transferencia exitosa. Nuevo saldo: " + usuario.saldo);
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
      console.log("Su saldo actual es: " + usuario.saldo);
    }
  }
} else {
  console.log("Demasiados intentos. Adiós.");
}
