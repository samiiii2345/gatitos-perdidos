// Este código solo muestra un mensaje de éxito cuando alguien intenta enviar el formulario
document.addEventListener('DOMContentLoaded', () => {
    console.log("Catálogo de Gatitos cargado correctamente.");
    
    const botonReportar = document.querySelector('form');
    if(botonReportar) {
        botonReportar.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("¡Reporte recibido! Revisaremos los datos pronto.");
        });
    }
});