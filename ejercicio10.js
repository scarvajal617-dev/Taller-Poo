class Product {
  constructor(id, nombre, precio) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
  }

  calcularPrecioTotal(cantidad) {
    return this.precio * cantidad;
  }
}

class PersonalCareProduct extends Product {
  constructor(id, nombre, precio, garantiaMeses) {
    super(id, nombre, precio);
    this.garantiaMeses = garantiaMeses;
  }

  calcularPrecioTotal(cantidad) {
    // Calculamos el precio base
    let total = super.calcularPrecioTotal(cantidad);
    
    // Simulamos un costo extra por la garantía (ejemplo: $1 por mes de garantía por producto)
    const costoGarantia = this.garantiaMeses * 1 * cantidad;
    
    return total + costoGarantia;
  }
}

const shampoo = new PersonalCareProduct(1, "Shampoo Premium", 10, 12); // 12 meses de garantía
console.log("Precio Total (con garantía):", shampoo.calcularPrecioTotal(2));