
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



