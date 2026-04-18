class BankAccount {
  constructor(numeroCuenta, saldoInicial) {
    this.numeroCuenta = numeroCuenta;
    this.saldo = saldoInicial;
  }

  // Método para agregar dinero
  depositar(cantidad) {
    this.saldo += cantidad; // Sumamos la cantidad al saldo actual
    console.log(`Depositado: ${cantidad}. Saldo actual: ${this.saldo}`);
  }

  // Método para sacar dinero
  retirar(cantidad) {
    if (cantidad > this.saldo) {
      console.log("Fondos insuficientes.");
    } else {
      this.saldo -= cantidad; // Restamos la cantidad del saldo
      console.log(`Retirado: ${cantidad}. Saldo actual: ${this.saldo}`);
    }
  }
}

// Creamos una cuenta con saldo inicial de 1000
const cuenta1 = new BankAccount("123456", 1000);

cuenta1.depositar(500); // Ahora tiene 1500
cuenta1.retirar(200);   // Ahora tiene 1300