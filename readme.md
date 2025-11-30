🛠️ E2-M3 Ejercicio

# 🛠️ E2-M3 — Gestor Interactivo de Lista de Tareas

## Objetivo

Crear una aplicación de consola que permita al usuario añadir múltiples tareas a una lista y luego mostrarlas de forma ordenada y numerada. 📝

## Instrucciones

1. Inicialización

    Declara un array vacío que funcionará como tu lista de tareas. Por ejemplo:

    ```javascript
    let listaDeTareas = [];
    ```

2. Añadir tareas de forma interactiva

    - Utiliza un bucle (`while` o `do...while`) para permitir que el usuario agregue varias tareas consecutivamente.
    - Dentro del bucle, usa `prompt()` para solicitar al usuario que ingrese una nueva tarea.
    - Añade la tarea ingresada al final del array con `push()`.
    - Después de añadir una tarea, usa `confirm()` para preguntarle al usuario si desea agregar otra. El bucle continúa mientras el usuario acepte.

    Ejemplo (esquema):

    ```javascript
    let listaDeTareas = [];
    let agregar = true;

    while (agregar) {
        const tarea = prompt('Ingresa una nueva tarea:');
        if (tarea && tarea.trim() !== '') {
            listaDeTareas.push(tarea.trim());
        }
        agregar = confirm('¿Deseas agregar otra tarea?');
    }
    ```

3. Mostrar la lista final

    - Una vez que el usuario decida no agregar más tareas, muestra la lista completa en la consola.
    - Usa un bucle (`for` o `forEach`) para iterar y `console.log()` para imprimir cada tarea numerada.

    Ejemplo de salida en consola:

    ```text
    --- Lista de Tareas Pendientes ---

    1. Estudiar arreglos y bucles en JavaScript.
    2. Realizar el Ejercicio 2.
    3. Subir el código a GitHub.
    ```

## Conceptos a aplicar

-   **Estructuras de datos:** arrays (`let listaDeTareas = []`).
-   **Métodos de array:** `push()`.
-   **Bucles:** `while`/`do...while` para entrada y `for`/`forEach` para salida.
-   **Entrada de usuario:** `prompt()` y `confirm()`.
-   **Salida por consola:** `console.log()`.
-   **Manipulación de strings (opcional):** `trim()`, concatenación, plantillas literales.

## Cómo usar

-   Abre `index.html` en el navegador.
-   Abre la consola del navegador (F12 o Ctrl+Shift+I) y sigue las indicaciones (el script emplea `prompt`/`confirm`).

## Entrega

El trabajo deberá entregarse mediante un repositorio público en GitHub. Comparte únicamente el enlace al repositorio. 📤
