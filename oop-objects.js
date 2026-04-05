
// ───Constructor de Movimiento ───────────────────────────

function Movimiento(nombre, tipo, valor) {
  if (!nombre || typeof nombre !== 'string') throw new Error('Nombre inválido');
  if (tipo !== 'ingreso' && tipo !== 'gasto')  throw new Error('Tipo debe ser "ingreso" o "gasto"');
  if (typeof valor !== 'number' || valor <= 0) throw new Error('Valor debe ser un número positivo');

  this.nombre = nombre;
  this.tipo   = tipo;
  this.valor  = valor;
  this.fecha  = new Date().toLocaleDateString('es-PE');

  this.esIngreso = function() { return this.tipo === 'ingreso'; };
  this.esGasto   = function() { return this.tipo === 'gasto'; };

  // ──formatear() ───────────────────────────────
  this.formatear = function() {
    const signo = this.esIngreso() ? '+' : '-';
    return `${this.nombre}: ${signo}$${this.valor.toLocaleString('es-PE')}`;
  };

  // ──validación ─────────────────────────────────
  this.esValido = function() {
    return (
      typeof this.nombre === 'string' && this.nombre.trim() !== '' &&
      (this.tipo === 'ingreso' || this.tipo === 'gasto') &&
      typeof this.valor === 'number' && this.valor > 0
    );
  };
}


// ───Constructor de Presupuesto ───────────────────────────

function Presupuesto() {
  this.movimientos    = [];
  this.fechaCreacion  = new Date().toLocaleDateString('es-PE');

  // ── Agregar / eliminar ───────────────────────────────────
  this.agregarMovimiento = function(movimiento) {
    if (movimiento instanceof Movimiento) {
      this.movimientos.push(movimiento);
      return true;
    }
    return false;
  };

  this.eliminarMovimiento = function(indice) {
    if (indice >= 0 && indice < this.movimientos.length) {
      return this.movimientos.splice(indice, 1)[0];
    }
    return null;
  };

  // ── Totales ──────────────────────────────────────────────
  this.obtenerTotalIngresos = function() {
    return this.movimientos
      .filter(m => m.esIngreso())
      .reduce((acc, m) => acc + m.valor, 0);
  };

  this.obtenerTotalGastos = function() {
    return this.movimientos
      .filter(m => m.esGasto())
      .reduce((acc, m) => acc + m.valor, 0);
  };

  this.calcularBalance = function() {
    return this.obtenerTotalIngresos() - this.obtenerTotalGastos();
  };

  // ──obtenerMovimientosPorTipo() ────────────────
  this.obtenerMovimientosPorTipo = function(tipo) {
    return this.movimientos.filter(m => m.tipo === tipo);
  };

  // ──obtenerPromedioGastos() ───────────────────
  this.obtenerPromedioGastos = function() {
    const gastos = this.obtenerMovimientosPorTipo('gasto');
    if (gastos.length === 0) return 0;
    return this.obtenerTotalGastos() / gastos.length;
  };

  // ── Resumen general ──────────────────────────────────────
  this.obtenerResumen = function() {
    return {
      totalIngresos        : this.obtenerTotalIngresos(),
      totalGastos          : this.obtenerTotalGastos(),
      balance              : this.calcularBalance(),
      cantidadMovimientos  : this.movimientos.length,
      promedioGastos       : this.obtenerPromedioGastos(),
    };
  };

  // ── Búsqueda ─────────────────────────────────────────────
  this.buscarMovimiento = function(nombre) {
    return this.movimientos.find(
      m => m.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
  };

  // ── Logro 1: verificarLimites() ─────────────────────────
  this.verificarLimites = function() {
    const ingresos = this.obtenerTotalIngresos();
    if (ingresos === 0) return { alerta: false, mensaje: 'Sin ingresos registrados' };
    const ratio = this.obtenerTotalGastos() / ingresos;
    const porcentaje = (ratio * 100).toFixed(1);
    return {
      alerta    : ratio > 0.8,
      porcentaje: porcentaje,
      mensaje   : ratio > 0.8
        ? `Los gastos representan el ${porcentaje}% de los ingresos (límite: 80%)`
        : `Los gastos representan el ${porcentaje}% de los ingresos`,
    };
  };

  // ── Logro 2: validarPresupuesto() ────────────────────────
  this.validarPresupuesto = function() {
    return this.movimientos.every(m => m instanceof Movimiento && m.esValido());
  };
}


// ─── 3. Demo / Pruebas en consola ────────────────────────────

const miPresupuesto = new Presupuesto();

miPresupuesto.agregarMovimiento(new Movimiento('Salario',     'ingreso', 3000));
miPresupuesto.agregarMovimiento(new Movimiento('Freelance',   'ingreso',  500));
miPresupuesto.agregarMovimiento(new Movimiento('Comida',      'gasto',    200));
miPresupuesto.agregarMovimiento(new Movimiento('Transporte',  'gasto',    150));
miPresupuesto.agregarMovimiento(new Movimiento('Luz y agua',  'gasto',     80));

console.log('=== Gestor de Presupuesto Personal – Lab 07 ===\n');
console.log('Movimientos:');
miPresupuesto.movimientos.forEach((m, i) => console.log(`  [${i}] ${m.formatear()}  (${m.fecha})`));

console.log('\nResumen:', miPresupuesto.obtenerResumen());
console.log('Límites:', miPresupuesto.verificarLimites());
console.log('Válido:', miPresupuesto.validarPresupuesto());
console.log('Promedio gastos: $' + miPresupuesto.obtenerPromedioGastos().toFixed(2));