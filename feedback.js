/**
 * LÓGICA DEL COMPONENTE (Vanilla JS)
 */
document.addEventListener('DOMContentLoaded', () => {
    // Referencias al DOM
    const slider = document.getElementById('satisfaction-slider');
    const submitBtn = document.getElementById('submit-btn');
    const commentBox = document.getElementById('comment-box');
    const form = document.getElementById('feedback-form');
    const errorMsg = document.getElementById('error-msg');

    const formView = document.getElementById('form-view');
    const successView = document.getElementById('success-view');
    const submittedComment = document.getElementById('submitted-comment');

    // Referencia al nuevo botón de regresar
    const backBtn = document.getElementById('back-btn');

    // Expresión regular para encontrar palabras prohibidas
    const forbiddenWordsRegex = /(carne|huevo|leche)/i;

    /**
     * EVENTO: Interacción con el Slider
     * Maneja el cambio de fondo y habilita el botón.
     */
    slider.addEventListener('input', (event) => {
        // 1. Habilitar el botón si es la primera interacción
        if (submitBtn.disabled) {
            submitBtn.disabled = false;
        }

        // 2. Cambiar color de fondo dinámicamente
        const value = event.target.value;
        if (value === '1') {
            document.body.style.backgroundColor = 'var(--bg-malo)';
        } else if (value === '2') {
            document.body.style.backgroundColor = 'var(--bg-regular)';
        } else if (value === '3') {
            document.body.style.backgroundColor = 'var(--bg-bueno)';
        }
    });

    /**
     * EVENTO: Limpiar error al escribir
     * Mejora de UX: Si el usuario tuvo un error y empieza a corregir, limpiamos la alerta.
     */
    commentBox.addEventListener('input', () => {
        if (commentBox.classList.contains('input-error')) {
            commentBox.classList.remove('input-error');
            errorMsg.style.display = 'none';
        }
    });

    /**
     * EVENTO: Envío del formulario
     * Aplica la regla de negocio y maneja la transición a la pantalla de éxito.
     */
    form.addEventListener('submit', (event) => {
        // Prevenir que el navegador recargue la página
        event.preventDefault();

        const commentText = commentBox.value.trim();

        // 3. Validación de Negocio Crítica (Filtro Vegano)
        if (forbiddenWordsRegex.test(commentText)) {
            // Mostrar error visual
            commentBox.classList.add('input-error');
            errorMsg.style.display = 'block';
            return; // Detener la ejecución, no enviar.
        }

        // 4. Feedback Post-Envío
        // Ocultar vista del formulario y mostrar éxito
        formView.classList.add('hidden');
        successView.classList.remove('hidden');

        // Si el usuario dejó un comentario válido, renderizarlo
        if (commentText !== '') {
            submittedComment.textContent = `"${commentText}"`;
            submittedComment.classList.remove('hidden');
        }
    });

    /**
     * NUEVO EVENTO: Volver a evaluar
     * Resetea la interfaz a su estado inicial.
     */
    backBtn.addEventListener('click', () => {
        // 1. Ocultar éxito y mostrar formulario
        successView.classList.add('hidden');
        formView.classList.remove('hidden');

        // 2. Limpiar el formulario y comentarios mostrados
        form.reset();
        submittedComment.textContent = '';
        submittedComment.classList.add('hidden');

        // 3. Restaurar estados visuales iniciales
        slider.value = '2'; // Forzar slider al centro visualmente
        document.body.style.backgroundColor = 'var(--bg-neutro)'; // Fondo original
        submitBtn.disabled = true; // Bloquear botón nuevamente

        // 4. Limpiar posibles errores visuales que hayan quedado
        commentBox.classList.remove('input-error');
        errorMsg.style.display = 'none';
    });
});