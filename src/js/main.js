// Este archivo contiene el código JavaScript para la interactividad de la landing page.
// Se pueden incluir funciones para animaciones, manejo de eventos y cualquier lógica necesaria para mejorar la experiencia del usuario.

document.addEventListener('DOMContentLoaded', () => {
    // Ejemplo de función para animar el scroll hacia las secciones
    const links = document.querySelectorAll('nav a');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Aquí puedes añadir más funciones para mejorar la interactividad
});