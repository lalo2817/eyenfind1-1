document.addEventListener('DOMContentLoaded', () => {
    console.log("¡Módulo de Perfil cargado correctamente con sincronización global!");

    window.addEventListener('storage', (event) => {
        if (event.key === 'theme') {
            const newTheme = event.newValue || 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            console.log(`Tema actualizado externamente a: ${newTheme}`);
        }
    });


    window.addEventListener('focus', () => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        if (savedTheme !== currentTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
        }
    });

  
    const pubCards = document.querySelectorAll('.pub-card');

    pubCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const isVideo = card.classList.contains('video-pub');
            const type = isVideo ? 'Video' : 'Foto';
            
            console.log(`Click en la publicación #${index + 1} de tipo: ${type}`);
            
            if (isVideo) {
                alert(`▶️ Reproduciendo Video #${index + 1}... (Conectando con el backend)`);
            } else {
                alert(`🖼️ Abriendo Foto #${index + 1} en pantalla completa...`);
            }
        });
    });
});