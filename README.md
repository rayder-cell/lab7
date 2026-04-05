
## Estructura del Proyecto

personal-budget/
├── index.html            # Página principal
├── app.js                # Lógica principal y pruebas
├── functional-utils.js   # Funciones puras y utilitarias
└── README.md             # Documentación




## Funciones Implementadas

### Parte 1 – Extracción de Datos

obtenerNombres(movimientos) => Retorna array con los nombres 
obtenerValores(movimientos) => Retorna array con los valores 
calcularTotal(valores) => Suma todos los valores 
contarPorTipo(movimientos) => Cuenta ingresos y gastos 

### Parte 2 – Filtrado y Búsqueda

obtenerIngresos(movimientos) => Filtra solo ingresos 
obtenerGastos(movimientos) => Filtra solo gastos 
filtrarPorMonto(movimientos, minimo) => Filtra por monto mínimo 
buscarPorNombre(movimientos, nombre) => Busca por nombre 
obtenerPrimero(movimientos, tipo) => Primer elemento del tipo 
obtenerTotalPorTipo(movimientos, tipo) => Total por tipo 

### Parte 3 – Reportes

generarReporte(movimientos) => Reporte financiero completo 
calcularBalance(movimientos) => Ingresos menos gastos 
obtenerPromedio(movimientos, tipo) => Promedio por tipo 
validarPresupuesto(movimientos, limite) => Verifica límite de gastos 
categorizarPorMonto(movimientos) => Agrupa en bajo/medio/alto 
analizarPatrones(movimientos) => Ordena y analiza gastos 
busquedaAvanzada(movimientos, criterios) => Filtros múltiples 

### Logros Adicionales

ordenarPorValor(movimientos, orden) => Ordena por valor asc/desc 
ordenarPorNombre(movimientos) => Ordena alfabéticamente 
calcularMediana(movimientos) => Mediana de los montos 
calcularModa(movimientos) => Moda de los montos 
calcularDesviacion(movimientos) => Desviación estándar 

---

## Conceptos Aplicados

- **Funciones Puras** — sin efectos secundarios
- **map()** — transformar arrays
- **filter()** — filtrar elementos
- **find()** — buscar un elemento
- **reduce()** — acumular valores
- **sort()** — ordenar arrays

## Lab 07 – Programación Orientada a Objetos
 
### Constructor `Movimiento(nombre, tipo, valor)`
 
| Propiedad / Método | Descripción |
|---|---|
| `nombre`, `tipo`, `valor`, `fecha` | Estado del movimiento |
| `esIngreso()` | `true` si el tipo es `'ingreso'` |
| `esGasto()` | `true` si el tipo es `'gasto'` |
| `formatear()` | Retorna `"Salario: +$3000"` o `"Comida: -$200"` |
| `esValido()` | Valida que todos los campos sean correctos |
 
### Constructor `Presupuesto()`
 
| Método | Descripción |
|---|---|
| `agregarMovimiento(mov)` | Agrega si es instancia de `Movimiento` |
| `eliminarMovimiento(indice)` | Elimina por índice |
| `obtenerTotalIngresos()` | Suma de todos los ingresos |
| `obtenerTotalGastos()` | Suma de todos los gastos |
| `calcularBalance()` | Ingresos − Gastos |
| `obtenerResumen()` | Objeto con todos los totales |
| `obtenerMovimientosPorTipo(tipo)` | Filtra por `'ingreso'` o `'gasto'` |
| `obtenerPromedioGastos()` | Promedio de los gastos registrados |
| `buscarMovimiento(nombre)` | Búsqueda parcial sin distinguir mayúsculas |
| `verificarLimites()` | Alerta si gastos superan el 80% de ingresos |
| `validarPresupuesto()` | Verifica que todos los movimientos sean válidos |
 
---
 
## Transición Funcional → OOP
 
**¿Qué ventajas tiene usar objetos vs funciones puras?**
Los objetos agrupan datos y comportamientos en una sola unidad. Al instanciar Presupuesto, el estado (movimientos) viaja junto con los métodos que lo manipulan, evitando que los arrays y las funciones queden dispersos en el código global.
 
**¿Cómo cambió la organización del código con constructores?**
Cada entidad del dominio (Movimiento, Presupuesto) tiene su propio molde. Agregar lógica nueva es tan simple como añadir un método al constructor correspondiente, sin tocar el resto del archivo.
 
**¿Qué diferencias hay entre funciones y métodos?**
Los métodos tienen acceso directo al estado del objeto a través de this, mientras que las funciones puras necesitan recibir todos sus datos como parámetros. Esto hace que los métodos sean más expresivos pero que dependan del estado interno.
 
**¿Cómo se conecta este laboratorio con el Gestor de Presupuesto Personal?**
La interfaz en index.html consume exactamente los mismos constructores: crea instancias con new, llama a métodos como obtenerResumen() o verificarLimites(), y actualiza el DOM en tiempo real.
 

