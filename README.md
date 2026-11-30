# Café Origen: motor de análisis de ventas (v1.0)

Motor en JavaScript (Node.js) que lee un historial de ventas y genera un reporte con los indicadores del negocio: resumen, ventas por ciudad, productos, clientes recurrentes, producto estrella, combo de regalo, cupón y mejor semana. No tiene dependencias externas.

## Requisitos

- Node.js 18 o superior (probado con Node 22).

## Cómo ejecutarlo

Todos los comandos se ejecutan desde la carpeta raíz del proyecto, la que contiene `README.md`.

**1. Reporte completo con los datos reales del Día 1:**

```bash
node src/reporte.js
```

**2. Reporte con un historial generado de n ventas** (por ejemplo, 100.000, que tarda menos de un segundo):

```bash
node src/reporte.js 100000
```

Si el argumento no es un número entero positivo, el programa muestra el uso correcto y termina con código de error.

**3. Pruebas de verificación:** cada script debe terminar sin `DIFERENTE` ni errores.

```bash
node src/verificar.js                 # versión con ciclo vs. versión con métodos
node src/verificar_recurrentes.js     # original vs. Set vs. Map en clientes recurrentes
node src/verificar_nuevas.js          # combos, producto estrella y primer cliente único
node src/verificar_semanas.js         # ventana deslizante y dos punteros
```

**4. Mediciones de rendimiento:**

```bash
node src/medir_reporte.js             # reporte v0.1 vs. v1.0
node src/medir_rendimiento.js         # todas las funciones del motor
node src/medir_recurrentes_versiones.js
node src/medir_combos_y_analisis.js
```

Los tiempos cambian entre máquinas y entre ejecuciones. Compara órdenes de magnitud y el crecimiento al multiplicar `n` por 10, no los milisegundos exactos.

## Qué preguntas responde

| Pregunta | Sección del reporte |
|---|---|
| ¿Cuánto se vendió, cuántas unidades y cuál fue el ticket promedio? | Resumen general |
| ¿Cuál fue la venta más grande? | Resumen general |
| ¿Qué ciudades generan más ventas? | Ventas por ciudad |
| ¿Qué productos se venden más en unidades? | Unidades por producto |
| ¿Qué 3 productos generan más dinero? | Top 3 productos por valor |
| ¿Cuánto se vendió en un día concreto? | Ventas por día |
| ¿Qué clientes compraron más de una vez? | Clientes recurrentes |
| ¿Cuál es el producto más vendido de cada ciudad? | Producto estrella por ciudad |
| ¿Qué dos productos se pueden regalar con un presupuesto de $ 87.000? | Combo de regalo sugerido |
| ¿Qué cliente recibe un cupón por haber comprado una sola vez? | Cliente para cupón |
| ¿Cuál fue la mejor semana de 7 días consecutivos? | Mejor semana |

## Cómo se calcula

- **Ciudades y productos** se normalizan (sin espacios sobrantes y en minúsculas) para que "Bogotá" y "Bogotá " cuenten como una sola ciudad.
- **Clientes recurrentes** usa un `Map` con el número de compras de cada cliente. Es lineal en el número de ventas.
- **Producto estrella** cuenta las apariciones de cada producto en cada ciudad. En caso de empate gana el producto que apareció primero en esa ciudad.
- **Combo de regalo** busca dos productos distintos del catálogo cuya suma sea exactamente el presupuesto. Si no existe, lo indica.
- **Cliente para cupón** es el primer cliente, en orden de las ventas, que aparece una sola vez en todo el historial.
- **Mejor semana** recorre el calendario completo de días (los días sin ventas cuentan como 0) con una ventana deslizante de 7 días. Si hay menos de 7 días, lo indica.

## Estructura del proyecto

```
cafe-origen-analitica/
├── README.md             # este documento
├── RENDIMIENTO.md        # complejidad, mediciones y proyección
├── bitacora.md           # decisiones, trazas, errores y uso de IA
└── src/
    ├── reporte.js                  # reporte final (punto de entrada)
    ├── datos.js                    # ventas del Día 1
    ├── generador.js                # genera n ventas de prueba
    ├── catalogo.js                 # productos y precios
    ├── analitica.js                # cálculos básicos del historial
    ├── recurrentes.js              # clientes recurrentes (versión original, para comparar)
    ├── recurrentesOptimizadas.js   # clientes recurrentes con Set y Map
    ├── analisisVentas.js           # producto estrella y primer cliente único
    ├── combos.js                   # combo de regalo (fuerza bruta y Map)
    ├── semanas.js                  # mejor semana (fuerza bruta y ventana deslizante)
    ├── presupuesto.js              # par de precios bajo presupuesto (dos punteros)
    ├── totalCiudad.js              # total por ciudad: encadenado vs. una pasada
    ├── instrumentadas.js           # versiones que cuentan operaciones
    ├── explorar.js                 # exploración inicial del arreglo de datos
    ├── verificar*.js               # pruebas de resultados
    ├── medir*.js                   # mediciones de tiempo y de operaciones
    └── bitacora.md                 # decisiones, trazas, errores y uso de IA
```

## Notas

- Los valores en pesos se muestran con formato colombiano (`$ 985.000`).
- Ninguna función del reporte es cuadrática: todas recorren las ventas una o dos veces. La versión original de clientes recurrentes (`recurrentes.js`) es O(n²) y se conserva solo como referencia de comparación.
- Las funciones no modifican el arreglo de ventas ni el catálogo.
- La documentación de complejidad y de rendimiento está en `RENDIMIENTO.md`. El método y las decisiones de cada cambio están en `src/bitacora.md`.