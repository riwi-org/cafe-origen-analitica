//funciones de semanas y de presupuesto
const { mejorSemanaBruta, mejorSemana } = require('./semanas');
const { parMasCercano } = require('./presupuesto');
const catalogo = require('./catalogo');

//totales diarios de septiembre, en miles de pesos
const ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370];

const K = 7;
const pesos = miles => `$ ${(miles * 1000).toLocaleString("es-CO")}`;

//1. septiembre: ambas versiones deben coincidir
const bruta = mejorSemanaBruta(ventasDiarias, K);
const ventana = mejorSemana(ventasDiarias, K);
console.log('--- mejor semana de septiembre (7 días) ---');
console.log('bruta:  ', bruta);
console.log('ventana:', ventana);
console.log(`día de inicio ${ventana.dia} (${pesos(ventana.total)}) | coinciden: ${bruta.total === ventana.total && bruta.inicio === ventana.inicio ? 'OK' : 'DIFERENTE'}`);

//2. traza: las tres primeras posiciones de la ventana
console.log('--- traza de la ventana (primeras 3 posiciones) ---');
let suma = ventasDiarias.slice(0, K).reduce((t, x) => t + x, 0);
for (let inicio = 0; inicio < 3; inicio++) {
    if (inicio > 0) suma = suma - ventasDiarias[inicio - 1] + ventasDiarias[inicio + K - 1];
    console.log(`inicio día ${inicio + 1}: días ${inicio + 1}-${inicio + K} | total ${suma} mil (${pesos(suma)})`);
}

//3. 100.000 días generados al azar: comparación y tiempos
const aleatorios = Array.from({ length: 100000 }, () => 100 + Math.floor(Math.random() * 701));
console.time('bruta 100.000 días');
const rBruta = mejorSemanaBruta(aleatorios, K);
console.timeEnd('bruta 100.000 días');
console.time('ventana 100.000 días');
const rVentana = mejorSemana(aleatorios, K);
console.timeEnd('ventana 100.000 días');
console.log('100.000 días coinciden:', rBruta.total === rVentana.total && rBruta.inicio === rVentana.inicio ? 'OK' : 'DIFERENTE');

//4. casos borde de semanas
console.log('k mayor que días:', mejorSemana([1, 2, 3], 5), mejorSemanaBruta([1, 2, 3], 5));
console.log('k = 0:', mejorSemana([1, 2, 3], 0));
console.log('k = días:', mejorSemana([1, 2, 3], 3));

//5. parMasCercano con precios del catálogo
const precios = catalogo.map(p => p.precio);
console.log('--- parMasCercano (catálogo) ---');
for (const presupuesto of [100000, 140000, 40000]) {
    console.log(`presupuesto ${presupuesto}:`, parMasCercano(precios, presupuesto));
}
console.log('precios originales sin cambios:', precios.join(', '));

//6. comprobación contra fuerza bruta con 2.000 conjuntos aleatorios
const mejorBruto = (arr, presupuesto) => {
    let mejor = null;
    for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) {
        const s = arr[i] + arr[j];
        if (s <= presupuesto && (mejor === null || s > mejor)) mejor = s;
    }
    return mejor;
};
let errores = 0;
for (let t = 0; t < 2000; t++) {
    const arr = Array.from({ length: 2 + Math.floor(Math.random() * 15) }, () => 1000 * (1 + Math.floor(Math.random() * 100)));
    const presupuesto = 1000 * Math.floor(Math.random() * 200);
    const par = parMasCercano(arr, presupuesto);
    const sumaPar = par === null ? null : par[0] + par[1];
    if (sumaPar !== mejorBruto(arr, presupuesto) || (par !== null && sumaPar > presupuesto)) errores++;
}
console.log('comprobación aleatoria (2.000 conjuntos), errores:', errores);