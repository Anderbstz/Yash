document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const flowerContainer = document.getElementById('flowerContainer');
    const flowersElement = document.getElementById('flowers');
    
    // Configuración de la animación
    const flowerCount = 50;
    const minDuration = 5;
    const maxDuration = 15;
    const minSize = 30;
    const maxSize = 80;
    
    // Función para generar un número aleatorio entre min y max
    function random(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    // Función para crear y animar las flores
    function createFlowers() {
        flowersElement.innerHTML = '';
        
        for (let i = 0; i < flowerCount; i++) {
            const flower = document.createElement('div');
            flower.classList.add('flower');
            
            // Propiedades aleatorias para cada flor
            const size = random(minSize, maxSize);
            const left = random(0, 100);
            const delay = random(0, 5);
            const duration = random(minDuration, maxDuration);
            
            // Aplicar estilos
            flower.style.width = `${size}px`;
            flower.style.height = `${size}px`;
            flower.style.left = `${left}%`;
            flower.style.animationDelay = `${delay}s`;
            flower.style.animationDuration = `${duration}s`;
            
            flowersElement.appendChild(flower);
        }
    }
    
    // Evento de clic en el botón
    startButton.addEventListener('click', () => {
        startButton.classList.add('hidden');
        flowerContainer.classList.remove('hidden');
        createFlowers();
        
        // Recrear flores cada cierto tiempo para mantener la animación
        setInterval(createFlowers, 10000);
    });
});