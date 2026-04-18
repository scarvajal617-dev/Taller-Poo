class Employee {
  constructor(nombre, salarioMensual) {
    this.nombre = nombre;
    this.salarioMensual = salarioMensual;
  }

  calcularSalarioAnual() {
    // Salario mensual por 12 meses
    return this.salarioMensual * 12;
  }
}

class Manager extends Employee {
  constructor(nombre, salarioMensual, departamento, bono) {
    super(nombre, salarioMensual);
    this.departamento = departamento;
    this.bono = bono; // Bono adicional anual
  }

  calcularSalarioAnual() {
    // Llamamos al cálculo normal del empleado y le sumamos el bono
    const salarioBase = super.calcularSalarioAnual();
    return salarioBase + this.bono;
  }
}

const gerente1 = new Manager("Carlos", 3000, "Ventas", 5000);
const gerente2 = new Manager("Maria", 3200, "Marketing", 6000);

console.log(`Salario Anual de ${gerente1.nombre}:`, gerente1.calcularSalarioAnual());
console.log(`Salario Anual de ${gerente2.nombre}:`, gerente2.calcularSalarioAnual());