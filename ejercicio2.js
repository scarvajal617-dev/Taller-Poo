class Rectangle {
  constructor(ancho, alto) {
    this.ancho = ancho;
    this.alto = alto;
  }

  // Método para calcular el área (ancho * alto)
  calcularArea() {
    return this.ancho * this.alto;
  }

  // Método para calcular el perímetro (suma de todos los lados)
  calcularPerimetro() {
    return 2 * (this.ancho + this.alto);
  }
}

// Creamos un rectángulo de 5 de ancho por 10 de alto
const miRectangulo = new Rectangle(5, 10);

console.log("Área:", miRectangulo.calcularArea());       // Debería ser 50
console.log("Perímetro:", miRectangulo.calcularPerimetro()); // Debería ser 30