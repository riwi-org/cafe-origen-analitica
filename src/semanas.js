//fuerza bruta: suma cada bloque de k días desde cero
//tiempo O(n·k), espacio O(1), con n = número de días
//devuelve { total, inicio, dia } o null si k no cabe en los días
function mejorSemanaBruta(dias, k) {
    if (k <= 0 || k > dias.length) return null; //caso borde: k inválido o mayor que los días

    let mejorTotal = -Infinity;
    let mejorInicio = 0;
    for (let inicio = 0; inicio <= dias.length - k; inicio++) {
        let total = 0;
        for (let d = inicio; d < inicio + k; d++) { //suma el bloque completo otra vez
            total += dias[d];
        }
        if (total > mejorTotal) { //estricto: en empate gana la semana que empieza primero
            mejorTotal = total;
            mejorInicio = inicio;
        }
    }
    return { total: mejorTotal, inicio: mejorInicio, dia: mejorInicio + 1 };
}

//ventana deslizante: calcula la primera ventana y luego suma el día que entra y resta el que sale
//tiempo O(n), espacio O(1)
//devuelve { total, inicio, dia } o null si k no cabe en los días
function mejorSemana(dias, k) {
    if (k <= 0 || k > dias.length) return null;

    //primera ventana: días 0 a k-1
    let suma = 0;
    for (let d = 0; d < k; d++) {
        suma += dias[d];
    }

    let mejorTotal = suma;
    let mejorInicio = 0;
    for (let inicio = 1; inicio <= dias.length - k; inicio++) {
        suma += dias[inicio + k - 1]; //entra el día nuevo al final de la ventana
        suma -= dias[inicio - 1];     //sale el día que quedó fuera por la izquierda
        if (suma > mejorTotal) {      //estricto: en empate gana la semana que empieza primero
            mejorTotal = suma;
            mejorInicio = inicio;
        }
    }
    return { total: mejorTotal, inicio: mejorInicio, dia: mejorInicio + 1 };
}

//exportamos las dos versiones
module.exports = { mejorSemanaBruta, mejorSemana };