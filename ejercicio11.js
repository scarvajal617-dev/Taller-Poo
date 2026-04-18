class BankAccount {
  constructor(numeroCuenta, titular, saldo) {
    this.numeroCuenta = numeroCuenta;
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(cantidad) {
    this.saldo += cantidad;
    console.log(`${this.titular} depositó ${cantidad}. Saldo: ${this.saldo}`);
  }

  retirar(cantidad) {
    if (this.saldo >= cantidad) {
      this.saldo -= cantidad;
      console.log(`${this.titular} retiró ${cantidad}. Saldo: ${this.saldo}`);
    } else {
      console.log("Fondos insuficientes para retirar.");
    }
  }

  transferir(cantidad, cuentaDestino) {
    if (this.saldo >= cantidad) {
      this.retirar(cantidad);           // Quitamos dinero de esta cuenta
      cuentaDestino.depositar(cantidad); // Lo ponemos en la otra cuenta
      console.log(`Transferencia de ${cantidad} realizada a ${cuentaDestino.titular}.`);
    } else {
      console.log("Fondos insuficientes para transferir.");
    }
  }
}

const cuentaAna = new BankAccount("001", "Ana", 1000);
const cuentaLuis = new BankAccount("002", "Luis", 500);

cuentaAna.transferir(200, cuentaLuis);