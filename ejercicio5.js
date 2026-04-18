// Clase base Shape (Figura)
class Shape {
  calcularArea() {
    // Este método debe ser sobrescrito por las subclases
    return 0;
  }
}

// Subclase Circle (Círculo)
class Circle extends Shape {
  constructor(radio) {
    super();
    this.radio = radio;
  }

  calcularArea() {
    // Fórmula del área del círculo: PI * radio^2
    return Math.PI * (this.radio ** 2);
  }
}

// Subclase Triangle (Triángulo)
class Triangle extends Shape {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }

  calcularArea() {
    // Fórmula del área del triángulo: (base * altura) / 2
    return (this.base * this.altura) / 2;
  }
}

const circulo = new Circle(5);
console.log("Área del Círculo:", circulo.calcularArea().toFixed(2));

const triangulo = new Triangle(10, 5);
console.log("Área del Triángulo:", triangulo.calcularArea());