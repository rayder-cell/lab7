// ==========================================
// PARTE 1: Funciones de Extracción Simple
// ==========================================

function obtenerNombres(movimientos) {
  return movimientos.map(mov => mov.nombre);
}

function obtenerValores(movimientos) {
  return movimientos.map(mov => mov.valor);
}

function calcularTotal(valores) {
  return valores.reduce((total, valor) => total + valor, 0);
}

// RETO 1.3: contarPorTipo

function contarPorTipo(movimientos) {
  return movimientos.reduce((conteo, mov) => {
    if (mov.tipo === "ingreso") {
      conteo.ingresos += 1;
    } else if (mov.tipo === "gasto") {
      conteo.gastos += 1;
    }
    return conteo;
  }, { ingresos: 0, gastos: 0 });
}


function obtenerIngresos(movimientos) {
  return movimientos.filter(mov => mov.tipo === 'ingreso');
}

function obtenerGastos(movimientos) {
  return movimientos.filter(mov => mov.tipo === 'gasto');
}

function filtrarPorMonto(movimientos, minimo) {
  return movimientos.filter(mov => mov.valor >= minimo);
}

function buscarPorNombre(movimientos, nombre) {
  return movimientos.find(mov => 
    mov.nombre.toLowerCase().includes(nombre.toLowerCase())
  );
}

function obtenerPrimero(movimientos, tipo) {
  return movimientos.find(mov => mov.tipo === tipo);
}

function obtenerTotalPorTipo(movimientos, tipo) {
  return movimientos
    .filter(mov => mov.tipo === tipo)
    .map(mov => mov.valor)
    .reduce((total, valor) => total + valor, 0);
}

// PARTE 3.1: Reporte Financiero Básico

function generarReporte(movimientos) {
  const ingresos = obtenerIngresos(movimientos);
  const gastos   = obtenerGastos(movimientos);

  return {
    totalIngresos : calcularTotal(obtenerValores(ingresos)),
    totalGastos   : calcularTotal(obtenerValores(gastos)),
    cantidad      : movimientos.length
  };
}

// PARTE 3.2: Funciones de Resumen

function calcularBalance(movimientos) {
  const reporte = generarReporte(movimientos);
  return reporte.totalIngresos - reporte.totalGastos;
}

function obtenerPromedio(movimientos, tipo) {
  const filtrados = movimientos.filter(mov => mov.tipo === tipo);
  if (filtrados.length === 0) return 0;
  return calcularTotal(obtenerValores(filtrados)) / filtrados.length;
}

// RETO 3.3: validarPresupuesto

function validarPresupuesto(movimientos, limite) {
  const totalGastos = obtenerTotalPorTipo(movimientos, "gasto");
  return {
    totalGastos,
    limite,
    dentroDelLimite : totalGastos <= limite,
    diferencia      : limite - totalGastos
  };
}

// RETO 3.4 Básico: categorizarPorMonto
function categorizarPorMonto(movimientos) {
  return movimientos.reduce((categorias, mov) => {
    if      (mov.valor < 200)  categorias.bajo.push(mov);
    else if (mov.valor < 1000) categorias.medio.push(mov);
    else                       categorias.alto.push(mov);
    return categorias;
  }, { bajo: [], medio: [], alto: [] });
}

// RETO 3.4 Intermedio: analizarPatrones

function analizarPatrones(movimientos) {
  const gastos = obtenerGastos(movimientos);

  return {
    menorGasto  : [...gastos].sort((a, b) => a.valor - b.valor)[0],
    mayorGasto  : [...gastos].sort((a, b) => b.valor - a.valor)[0],
    gastosOrdenados: [...gastos].sort((a, b) => b.valor - a.valor)
  };
}

// RETO 3.4 Avanzado: busquedaAvanzada

function busquedaAvanzada(movimientos, criterios) {
  return movimientos.filter(mov => {
    const cumpleTipo   = criterios.tipo   ? mov.tipo === criterios.tipo         : true;
    const cumpleMinimo = criterios.minimo ? mov.valor >= criterios.minimo       : true;
    const cumpleMaximo = criterios.maximo ? mov.valor <= criterios.maximo       : true;
    const cumpleNombre = criterios.nombre
      ? mov.nombre.toLowerCase().includes(criterios.nombre.toLowerCase())
      : true;
    return cumpleTipo && cumpleMinimo && cumpleMaximo && cumpleNombre;
  });
}

// LOGRO 1: Funciones de Ordenamiento

function ordenarPorValor(movimientos, orden = "asc") {
  return [...movimientos].sort((a, b) =>
    orden === "asc" ? a.valor - b.valor : b.valor - a.valor
  );
}

function ordenarPorNombre(movimientos) {
  return [...movimientos].sort((a, b) =>
    a.nombre.localeCompare(b.nombre)
  );
}

// LOGRO 2: Análisis Estadístico

function calcularMediana(movimientos) {
  const valores = obtenerValores([...movimientos])
    .sort((a, b) => a - b);
  const mitad = Math.floor(valores.length / 2);
  return valores.length % 2 === 0
    ? (valores[mitad - 1] + valores[mitad]) / 2
    : valores[mitad];
}

function calcularModa(movimientos) {
  const frecuencia = obtenerValores(movimientos).reduce((freq, valor) => {
    freq[valor] = (freq[valor] || 0) + 1;
    return freq;
  }, {});
  const maxFrecuencia = Math.max(...Object.values(frecuencia));
  return Object.keys(frecuencia)
    .filter(valor => frecuencia[valor] === maxFrecuencia)
    .map(Number);
}

function calcularDesviacion(movimientos) {
  const valores  = obtenerValores(movimientos);
  const promedio = calcularTotal(valores) / valores.length;
  const varianza = valores.reduce((sum, val) =>
    sum + Math.pow(val - promedio, 2), 0
  ) / valores.length;
  return Math.sqrt(varianza);
}
