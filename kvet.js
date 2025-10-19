window.onload = () => {
    // Odstránenie triedy "not-loaded" po 1 sekunde
    const c = setTimeout(() => {
        document.body.classList.remove("not-loaded");
        clearTimeout(c);
    }, 1000);

    const card = document.querySelector('.card');
    const flower = document.querySelector('.flowers'); // element kvetiny
    card.style.opacity = 0; // skryjeme kartu na začiatku

    // Aplikovanie plynulého blur na kvet po 10 sekundách
    const blurTimeout = setTimeout(() => {
        let blurValue = 0;
        const targetBlur = 3; // cieľová hodnota rozmazania
        const step = 0.05;
        const intervalTime = 20;
        const blurInterval = setInterval(() => {
            blurValue += step;
            if (blurValue >= targetBlur) {
                blurValue = targetBlur;
                clearInterval(blurInterval);

                // Keď je blur hotový, kartu zobrazíme
                card.style.transition = "opacity 0.5s ease";
                card.style.opacity = 1;
            }
            // Blur iba na kvetinu
            flower.style.filter = `blur(${blurValue}px)`;
        }, intervalTime);
        clearTimeout(blurTimeout);
    }, 10000); // 10 sekúnd od načítania

    const glow = card.querySelector('.glow');

    // Pohyb karty pri pohybe myšou
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * -10;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        const angle = 135 + rotateX - rotateY;
        card.style.setProperty('--angle', `${angle}deg`);
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `rotateX(0deg) rotateY(0deg)`;
        card.style.setProperty('--angle', `135deg`);
    });

    // ---------------- Audio Player ----------------
    const audio = document.getElementById('audio');
    const playPause = document.getElementById('playPause');
    const back5 = document.getElementById('back5');
    const forward15 = document.getElementById('forward15');
    const progress = document.getElementById('progress');
    const current = document.getElementById('current');
    const duration = document.getElementById('duration');
    const playlist = document.getElementById('playlist');

    let currentSong = null;

    // Kliknutie na skladbu
    playlist.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            document.querySelectorAll('.playlist li').forEach(li => li.classList.remove('active'));
            e.target.classList.add('active');
            const src = e.target.getAttribute('data-src');
            loadSong(src);
        }
    });

    function loadSong(src) {
        audio.src = src;
        audio.load();
        audio.play();
        playPause.textContent = '⏸️';
    }

    playPause.addEventListener('click', () => {
        if (!audio.src) return;
        if (audio.paused) {
            audio.play();
            playPause.textContent = '⏸️';
        } else {
            audio.pause();
            playPause.textContent = '▶️';
        }
    });

    back5.addEventListener('click', () => audio.currentTime -= 5);
    forward15.addEventListener('click', () => audio.currentTime += 15);

    audio.addEventListener('timeupdate', () => {
        progress.value = (audio.currentTime / audio.duration) * 100 || 0;
        current.textContent = formatTime(audio.currentTime);
        duration.textContent = formatTime(audio.duration);
    });

    progress.addEventListener('input', () => {
        audio.currentTime = (progress.value / 100) * audio.duration;
    });

    function formatTime(sec) {
        if (isNaN(sec)) return "0:00";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }
};