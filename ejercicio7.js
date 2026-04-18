class Book {
  constructor(titulo, autor, anio) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
  }

  mostrarDetalles() {
    console.log(`Libro: "${this.titulo}" por ${this.autor} (${this.anio})`);
  }
}

class Ebook extends Book {
  constructor(titulo, autor, anio, precio) {
    super(titulo, autor, anio);
    this.precio = precio;
  }

  mostrarDetalles() {
    // Usamos el método del padre para no repetir código y añadimos el precio
    super.mostrarDetalles();
    console.log(`Precio del Ebook: $${this.precio}`);
  }
}

const miEbook = new Ebook("Aprende JS", "Dev Experto", 2024, 19.99);
miEbook.mostrarDetalles();