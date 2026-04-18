class Animal {
  constructor(especie, sonido) {
    this.especie = especie;
    this.sonido = sonido;
  }

  hacerSonido() {
    console.log(`El ${this.especie} hace: ${this.sonido}`);
  }
}

class Perro extends Animal {
  constructor(especie, sonido, color) {
    super(especie, sonido);
    this.color = color;
  }

  hacerSonido() {
    // Sobrescribimos para incluir el color en el mensaje
    console.log(`El perro ${this.color} hace: ${this.sonido}`);
  }
}

const miPerro = new Perro("Canino", "Guau Guau", "Marrón");
miPerro.hacerSonido();