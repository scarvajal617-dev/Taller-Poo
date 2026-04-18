class Universidad {
  constructor(nombre) {
    this.nombre = nombre;
    this.departamentos = [];
  }

  agregarDepartamento(nombreDepto) {
    this.departamentos.push(nombreDepto);
    console.log(`Departamento "${nombreDepto}" agregado a ${this.nombre}.`);
  }

  eliminarDepartamento(nombreDepto) {
    this.departamentos = this.departamentos.filter(d => d !== nombreDepto);
    console.log(`Departamento "${nombreDepto}" eliminado.`);
  }

  mostrarDepartamentos() {
    console.log(`Departamentos de ${this.nombre}:`, this.departamentos);
  }
}

const miUni = new Universidad("Universidad Nacional");
miUni.agregarDepartamento("Ingeniería");
miUni.agregarDepartamento("Artes");
miUni.mostrarDepartamentos();
miUni.eliminarDepartamento("Artes");
miUni.mostrarDepartamentos();