//medición de tiempo con console.time: combos y análisis de ventas
const { generarVentas } = require('./generador');
const { comboRegalo, comboRegaloOptimizado } = require('./combos');
const { productoEstrellaPorCiudad, primerClienteUnico } = require('./analisisVentas');

//catálogo sintético de p productos con precios distintos
function catalogoGrande(p) {
    return Array.from({ length: p }, (_, i) => ({ id: i, nombre: `P${i}`, precio: 1000 + i * 7 }));
}

//1. combos: valor 1 no tiene combinación, así que se recorre todo el catálogo (peor caso)
console.log('--- comboRegalo (peor caso: sin combinación) ---');
for (const p of [1000, 2000, 4000]) {
    const catalogo = catalogoGrande(p);

    console.time(`fuerza bruta p=${p}`);
    comboRegalo(catalogo, 1);
    console.timeEnd(`fuerza bruta p=${p}`);

    console.time(`optimizada p=${p}`);
    comboRegaloOptimizado(catalogo, 1);
    console.timeEnd(`optimizada p=${p}`);
}

//2. análisis de ventas: funciones lineales con 10.000, 100.000 y 1.000.000 de ventas
console.log('--- productoEstrellaPorCiudad y primerClienteUnico ---');
for (const n of [10000, 100000, 1000000]) {
    const ventas = generarVentas(n);

    console.time(`productoEstrellaPorCiudad n=${n}`);
    productoEstrellaPorCiudad(ventas);
    console.timeEnd(`productoEstrellaPorCiudad n=${n}`);

    console.time(`primerClienteUnico n=${n}`);
    primerClienteUnico(ventas);
    console.timeEnd(`primerClienteUnico n=${n}`);
}