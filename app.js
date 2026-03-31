const movimientos = [
  { nombre: "Salario",     tipo: "ingreso", valor: 3000 },
  { nombre: "Comida",      tipo: "gasto",   valor: 200  },
  { nombre: "Freelance",   tipo: "ingreso", valor: 500  },
  { nombre: "Transporte",  tipo: "gasto",   valor: 150  }
];

console.log("Nombres:", obtenerNombres(movimientos));


console.log("Valores:", obtenerValores(movimientos));


console.log("Total:", calcularTotal(obtenerValores(movimientos)));

console.log("Conteo:", contarPorTipo(movimientos));


console.log("Ingresos:",      obtenerIngresos(movimientos));


console.log("Gastos:",        obtenerGastos(movimientos));


console.log("Monto >= 300:",  filtrarPorMonto(movimientos, 300));


console.log("Buscar 'sala':", buscarPorNombre(movimientos, "sala"));


console.log("Primer gasto:",  obtenerPrimero(movimientos, "gasto"));

console.log("Total ingresos:", obtenerTotalPorTipo(movimientos, "ingreso"));


console.log("Total gastos:",   obtenerTotalPorTipo(movimientos, "gasto"));


console.log("Reporte:",   generarReporte(movimientos));

console.log("Balance:",   calcularBalance(movimientos));

console.log("Prom. gasto:", obtenerPromedio(movimientos, "gasto"));

console.log("Presupuesto 400:", validarPresupuesto(movimientos, 400));

console.log("Presupuesto 300:", validarPresupuesto(movimientos, 300));

console.log("Categorías:", categorizarPorMonto(movimientos));

console.log("Patrones:", analizarPatrones(movimientos));

console.log("Búsqueda avanzada:", busquedaAvanzada(movimientos, {
  tipo: "ingreso", minimo: 400
}));

console.log("Por valor asc:",  ordenarPorValor(movimientos, "asc"));
console.log("Por valor desc:", ordenarPorValor(movimientos, "desc"));
console.log("Por nombre:",     ordenarPorNombre(movimientos));
//
console.log("Mediana:",    calcularMediana(movimientos));   // → 350
console.log("Moda:",       calcularModa(movimientos));      // → (valores únicos)
console.log("Desviación:", calcularDesviacion(movimientos));// → 1228.47

