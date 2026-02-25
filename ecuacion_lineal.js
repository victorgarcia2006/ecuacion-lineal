// Función para calcular y = xb + c
function calcularEcuacion() {
    // Obtener los valores de b y c
    var inputB = document.getElementById('inputB');
    var inputC = document.getElementById('inputC');
    
    var b = parseFloat(inputB.value);
    var c = parseFloat(inputC.value);
    
    // Calcular y1
    var inputX1 = document.getElementById('inputX1');
    var x1 = parseFloat(inputX1.value);
    var y1 = x1 * b + c;
    var resultY1 = document.getElementById('resultY1');
    resultY1.textContent = 'y1 = ' + y1;
    
    // Calcular y2
    var inputX2 = document.getElementById('inputX2');
    var x2 = parseFloat(inputX2.value);
    var y2 = x2 * b + c;
    var resultY2 = document.getElementById('resultY2');
    resultY2.textContent = 'y2 = ' + y2;
    
    // Calcular y3
    var inputX3 = document.getElementById('inputX3');
    var x3 = parseFloat(inputX3.value);
    var y3 = x3 * b + c;
    var resultY3 = document.getElementById('resultY3');
    resultY3.textContent = 'y3 = ' + y3;
    
    // Calcular y4
    var inputX4 = document.getElementById('inputX4');
    var x4 = parseFloat(inputX4.value);
    var y4 = x4 * b + c;
    var resultY4 = document.getElementById('resultY4');
    resultY4.textContent = 'y4 = ' + y4;
    
    // Calcular y5
    var inputX5 = document.getElementById('inputX5');
    var x5 = parseFloat(inputX5.value);
    var y5 = x5 * b + c;
    var resultY5 = document.getElementById('resultY5');
    resultY5.textContent = 'y5 = ' + y5;
}

// Obtener el botón de calcular
var botonCalcular = document.getElementById('btnCalcular');

// Agregar el evento click al botón
botonCalcular.addEventListener('click', calcularEcuacion);
