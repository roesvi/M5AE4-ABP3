# Explicación del Código: Callbacks en JavaScript

---

## Parte 1: Función `saludar`

### 1. Definición de la función

```javascript
function saludar(callback) {
    console.log('Buenos días');
    callback(); // Llamada a la función callback al final
}
```

Se crea una función llamada `saludar` que acepta un parámetro llamado `callback`.
Esta función hará dos cosas:
- Imprimirá "Buenos días" en la consola.
- Ejecutará la función que se le pasó como parámetro (`callback`).

### 2. Llamada a la función

```javascript
saludar(function() {
    console.log('¿Quieres un café?');
});
```

Aquí llamamos a `saludar` pasándole una función anónima como argumento (el callback).

**Flujo de ejecución:**
1. Se ejecuta `saludar` con la función anónima como parámetro.
2. Dentro de `saludar`:
    - Se imprime "Buenos días".
    - Se ejecuta la función anónima (`callback()`), que imprime "¿Quieres un café?".

**Salida en consola:**
```
Buenos días
¿Quieres un café?
```

---

## Parte 2: Función `operaciones`

### 1. Definición de la función

```javascript
function operaciones(a, b, minora, potencias) {
    var diferencia = a - b;
    var elevada = Math.pow(a, b); // a elevado a la b
    
    minora(a, b, diferencia); // Invocamos la 1ª función callback
    potencias(a, b, elevada); // Invocamos la 2ª función callback
}
```

Esta función acepta 4 parámetros:
- `a`: primer número.
- `b`: segundo número.
- `minora`: primera función callback.
- `potencias`: segunda función callback.

Realiza dos cálculos:
- `diferencia = a - b`
- `elevada = a^b` (a elevado a la potencia b)

Luego, ejecuta ambas funciones callback pasándoles los valores calculados.

### 2. Llamada a la función

```javascript
operaciones(5, 3,
    function(a, b, diferencia) {
        console.log(`La diferencia entre ${a} y ${b} es: ${diferencia}`);
    },
    function(a, b, elevada) {
        console.log(`Elevando ${a} a potencia ${b} se obtiene: ${elevada}`);
    }
);
```

Llamamos a `operaciones` con:
- `a = 5`, `b = 3`
- Dos funciones anónimas como callbacks.

**Flujo de ejecución:**
1. Se calcula `diferencia = 5 - 3 = 2`.
2. Se calcula `elevada = Math.pow(5, 3) = 125` (5^3).
3. Se ejecuta la primera callback (`minora`):
    - Recibe: `a=5`, `b=3`, `diferencia=2`.
    - Imprime: "La diferencia entre 5 y 3 es: 2".
4. Se ejecuta la segunda callback (`potencias`):
    - Recibe: `a=5`, `b=3`, `elevada=125`.
    - Imprime: "Elevando 5 a potencia 3 se obtiene: 125".

**Salida en consola:**
```
La diferencia entre 5 y 3 es: 2
Elevando 5 a potencia 3 se obtiene: 125
```

Flujo General Completo

    Se define saludar

    Se llama saludar con un callback → imprime los mensajes de saludo

    Se define operaciones

    Se llama operaciones con 5, 3 y dos callbacks

    Dentro de operaciones:

        Calcula diferencia y potencia

        Ejecuta ambos callbacks con los resultados

Salida final completa:

Buenos días
¿Quieres un café?
La diferencia entre 5 y 3 es: 2
Elevando 5 a potencia 3 se obtiene: 125

El código demuestra dos patrones comunes de callbacks:

    Un callback simple para ejecución secuencial (saludar)

    Callbacks para procesar resultados de cálculos (operaciones)