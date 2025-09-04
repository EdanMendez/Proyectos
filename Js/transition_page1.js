// transition_page1.js

// Configura la hora específica a la que quieres cambiar la página (24 horas formato)
const targetHour = 14; // 2 PM

// URL de la siguiente página
const nextPage = 'EficienciaPL3.html';

// Función para calcular el tiempo restante hasta la hora objetivo
function getTimeUntilTargetHour(hour) {
    const now = new Date();
    const target = new Date(now);
    target.setHours(hour, 0, 0, 0); // Set target time to the specified hour

    if (now > target) {
        target.setDate(target.getDate() + 1); // If the target time is already passed, set it to the next day
    }

    return target - now; // Return the difference in milliseconds
}

// Función para redirigir a la siguiente página
function redirectToNextPage() {
    window.location.href = nextPage;
}

// Configura el temporizador para cambiar de página automáticamente a la hora especificada
const timeUntilTargetHour = getTimeUntilTargetHour(targetHour);
setTimeout(redirectToNextPage, timeUntilTargetHour);
