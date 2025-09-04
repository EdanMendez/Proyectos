// transition_page2.js

// Configura la hora específica y los minutos a los que quieres cambiar la página (24 horas formato)
const targetHour = 14; // 2 PM
const targetMinutes = 5; // 5 minutos

// URL de la siguiente página
const nextPage = 'EficienciaPL2.html';

// Función para calcular el tiempo restante hasta la hora y minutos objetivo
function getTimeUntilTargetHour(hour, minutes) {
    const now = new Date();
    const target = new Date(now);
    target.setHours(hour, minutes, 0, 0); // Set target time to the specified hour and minutes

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
const timeUntilTargetHour = getTimeUntilTargetHour(targetHour, targetMinutes);
setTimeout(redirectToNextPage, timeUntilTargetHour);

