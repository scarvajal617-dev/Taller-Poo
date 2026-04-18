// Clase padre: Vehículo
class Vehiculo {
  constructor(marca, modelo, anio) {
    this.marca = marca;
    this.modelo = modelo;
    this.anio = anio;
  }

  mostrarDetalles() {
    console.log(`Vehículo: ${this.marca} ${this.modelo}, Año: ${this.anio}`);
  }
}

// Clase hija: Coche (hereda de Vehiculo)
class Coche extends Vehiculo {
  constructor(marca, modelo, anio, puertas) {
    // 'super' llama al constructor de la clase padre (Vehiculo)
    super(marca, modelo, anio);
    this.puertas = puertas; // Propiedad nueva exclusiva del Coche
  }

  // Sobrescribimos el método para incluir las puertas
  mostrarDetalles() {
    // Primero mostramos lo básico usando el método del padre si quisiéramos, 
    // pero aquí lo hacemos manual para incluir todo junto.
    console.log(`Coche: ${this.marca} ${this.modelo}, Año: ${this.anio}, Puertas: ${this.puertas}`);
  }
}

const miCoche = new Coche("Toyota", "Corolla", 2022, 4);
miCoche.mostrarDetalles();