// Función principal
function saludar(callback) {
    console.log('Buenos días');
    callback(); // Llamada a la función callback al final
}

// Llamada a la función principal con callback
saludar(function() {
    console.log('¿Quieres un café?');
});

function operaciones(a, b, minora, potencias) {
    var diferencia = a - b;
    var elevada = Math.pow(a, b); // a elevado a la b
    
    minora(a, b, diferencia); // Invocamos la 1ª función callback con más parámetros
    potencias(a, b, elevada); // Invocamos la 2ª función callback con más parámetros
}

operaciones(5, 3,
    function(a, b, diferencia) {
        console.log(`La diferencia entre ${a} y ${b} es: ${diferencia}`);
    },
    function(a, b, elevada) {
        console.log(`Elevando ${a} a potencia ${b} se obtiene: ${elevada}`);
    }
);