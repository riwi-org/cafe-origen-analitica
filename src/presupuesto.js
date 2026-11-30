//dos punteros: el mejor par de precios cuya suma no supera el presupuesto
//i empieza al inicio del arreglo ordenado y j al final
//tiempo O(n log n) por el sort + O(n) de la búsqueda; espacio O(n) por la copia ordenada
//devuelve [precioA, precioB] o null si ningún par cabe en el presupuesto
function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a - b); //copia numérica: no modifica el original

    let i = 0;
    let j = ordenados.length - 1;
    let mejor = null; //{ suma, a, b } del mejor par encontrado

    while (i < j) {
        const suma = ordenados[i] + ordenados[j];
        if (suma <= presupuesto) {
            //el par cabe: es candidato si mejora la suma; luego sube i para buscar uno más caro
            if (mejor === null || suma > mejor.suma) {
                mejor = { suma, a: ordenados[i], b: ordenados[j] };
            }
            i++;
        } else {
            //el par se pasa: baja j, porque con este j ningún i sirve
            j--;
        }
    }

    return mejor === null ? null : [mejor.a, mejor.b];
}

//exportamos la función
module.exports = { parMasCercano };