class Bank {
  constructor(nombreBanco) {
    this.nombreBanco = nombreBanco;
    this.sucursales = []; // Lista vacía para guardar sucursales
  }

  agregarSucursal(nombreSucursal) {
    this.sucursales.push(nombreSucursal); // Añade a la lista
    console.log(`Sucursal "${nombreSucursal}" agregada.`);
  }

  eliminarSucursal(nombreSucursal) {
    // Filtramos la lista para quitar la sucursal indicada
    this.sucursales = this.sucursales.filter(s => s !== nombreSucursal);
    console.log(`Sucursal "${nombreSucursal}" eliminada.`);
  }

  mostrarSucursales() {
    console.log(`Sucursales de ${this.nombreBanco}:`, this.sucursales);
  }
}

const miBanco = new Bank("Banco Nacional");
miBanco.agregarSucursal("Centro");
miBanco.agregarSucursal("Norte");
miBanco.mostrarSucursales();
miBanco.eliminarSucursal("Centro");
miBanco.mostrarSucursales();