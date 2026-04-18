// Definimos la clase Persona
class Persona {
  // El constructor es la función que se ejecuta al crear una nueva persona
  constructor(nombre, edad, pais) {
    this.nombre = nombre; // Guardamos el nombre
    this.edad = edad;     // Guardamos la edad
    this.pais = pais;     // Guardamos el país
  }

  // Método para mostrar la información en pantalla
  mostrarDetalles() {
    console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, País: ${this.pais}`);
  }
}

// Creamos dos instancias (dos personas reales basadas en la plantilla)
const persona1 = new Persona("Ana", 30, "Colombia");
const persona2 = new Persona("Luis", 25, "México");

// Mostramos los detalles de cada una
persona1.mostrarDetalles();
persona2.mostrarDetalles();