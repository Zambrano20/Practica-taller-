document.addEventListener('DOMContentLoaded', function() {

    const miBoton = document.getElementById('mi-boton');
    const miNombre = document.getElementById('mi-nombre');

    miBoton.addEventListener('click', function() {
        
        miNombre.style.color = '#E63946'; 
    });
    
});