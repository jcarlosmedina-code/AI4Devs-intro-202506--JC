/**
 * Función para invertir una cadena de texto.
 * Utiliza los métodos split(), reverse() y join() de JavaScript 
 * para una implementación concisa y eficiente.
 * @param {string} str - La cadena a invertir.
 * @returns {string} - La cadena invertida.
 */
function reverseString(str) {
    // 1. Convertir la cadena a un array de caracteres.
    // 2. Invertir el orden de los elementos del array.
    // 3. Unir los elementos del array de nuevo en una cadena.
    return str.split('').reverse().join('');
}

/**
 * Función que se ejecuta en el evento 'oninput' del textbox de entrada.
 * Procesa la cadena, valida la longitud y muestra el resultado invertido.
 */
function handleInput() {
    const inputElement = document.getElementById('input-text');
    const reversedElement = document.getElementById('reversed-text');
    const errorMessageElement = document.getElementById('error-message');

    // Obtener el valor actual del input
    let currentText = inputElement.value;
    const maxLength = 50;
    
    // 1. Validar la longitud de la cadena
    if (currentText.length > maxLength) {
        // En navegadores modernos, el atributo 'maxlength' previene esto, 
        // pero esta validación de JS asegura que el mensaje se muestre si
        // se intenta bypassear (ej. al pegar un texto largo)
        errorMessageElement.textContent = `⚠️ ¡Advertencia! Has superado el máximo de ${maxLength} caracteres permitidos.`;
        
        // Truncar la cadena para adherirse al límite de 50 (buena práctica)
        currentText = currentText.substring(0, maxLength);
        inputElement.value = currentText;
        
    } else {
        // Limpiar el mensaje de error si la longitud es válida
        errorMessageElement.textContent = '';
    }

    // 2. Invertir la cadena y actualizar el segundo textbox
    const reversedText = reverseString(currentText);
    reversedElement.value = reversedText;
}

// Inicializar el manejador de entrada al cargar la página para asegurar que 
// el campo de texto de entrada esté listo.
document.addEventListener('DOMContentLoaded', () => {
    const inputElement = document.getElementById('input-text');
    
    // Usar 'input' en lugar de 'keyup' es más robusto, ya que capta pegado de texto y otras interacciones.
    inputElement.addEventListener('input', handleInput);

    // Llamada inicial para limpiar el campo invertido en caso de que el navegador 
    // guarde valores previos.
    document.getElementById('reversed-text').value = '';
});