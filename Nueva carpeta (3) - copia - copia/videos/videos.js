const contenedor = document.querySelector('.video-container');
const videos = document.querySelectorAll('video');
const startOverlay = document.getElementById('start-overlay');


startOverlay.addEventListener('click', () => {
    startOverlay.style.opacity = '0';
    setTimeout(() => startOverlay.remove(), 400);
    
    if (videos[0]) {
        videos[0].muted = false;
        videos[0].play().catch(e => console.log(e));
    }
});


const observerOptions = {
    root: contenedor,
    rootMargin: '0px',
    threshold: 0.6
};

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting) {
            video.muted = false;
            video.play().catch(err => console.log("Esperando click inicial..."));
        } else {
            video.pause();
            video.currentTime = 0;
        }
    });
}, observerOptions);

videos.forEach(video => {
    videoObserver.observe(video);
    
    video.addEventListener('click', () => {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    });

   
    const card = video.closest('.video-card');
    const slider = card.querySelector('.progress-slider');
    const currentTimeText = card.querySelector('.current-time');
    const totalDurationText = card.querySelector('.total-duration');

    function formatTime(seconds) {
        let min = Math.floor(seconds / 60);
        let sec = Math.floor(seconds % 60);
        if (sec < 10) sec = '0' + sec;
        return `${min}:${sec}`;
    }

    video.addEventListener('timeupdate', () => {
        if (!video.duration) return;
        const percentage = (video.currentTime / video.duration) * 100;
        slider.value = percentage;
        currentTimeText.innerText = formatTime(video.currentTime);
    });

    video.addEventListener('loadedmetadata', () => {
        totalDurationText.innerText = formatTime(video.duration);
    });

    slider.addEventListener('input', () => {
        const time = (slider.value / 100) * video.duration;
        video.currentTime = time;
    });
});


function scrollParaVideo(direccion) {
    const alturaPantalla = window.innerHeight;
    if (direccion === 'next') {
        contenedor.scrollBy({ top: alturaPantalla, behavior: 'smooth' });
    } else if (direccion === 'prev') {
        contenedor.scrollBy({ top: -alturaPantalla, behavior: 'smooth' });
    }
}


function toggleLike(button) {
    button.classList.toggle('liked');
    const countSpan = button.querySelector('.like-count');
    let currentLikes = parseFloat(countSpan.innerText);
    
    if (button.classList.contains('liked')) {
        if (!isNaN(currentLikes)) countSpan.innerText = (currentLikes + 0.1).toFixed(1) + 'k';
    } else {
        if (!isNaN(currentLikes)) countSpan.innerText = (currentLikes - 0.1).toFixed(1) + 'k';
    }
}


window.addEventListener('storage', (event) => {
    if (event.key === 'theme') {
        const targetTheme = event.newValue || 'light';
        document.documentElement.setAttribute('data-theme', targetTheme);
    }
});