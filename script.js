// Incrementar contador de visitantes
function initializeCounter() {
    let count = localStorage.getItem('visitorCount') || 1337;
    count = parseInt(count) + 1;
    localStorage.setItem('visitorCount', count);
    
    const counterDisplay = document.getElementById('counter');
    counterDisplay.textContent = String(count).padStart(6, '0');
}

// Carregar entradas do guestbook
function loadGuestbookEntries() {
    const entries = JSON.parse(localStorage.getItem('guestbookEntries') || '[]');
    const container = document.getElementById('guestbookEntries');
    
    container.innerHTML = '';
    entries.forEach((entry, index) => {
        const entryDiv = document.createElement('div');
        entryDiv.className = 'guestbook-entry';
        entryDiv.innerHTML = `
            <div class="entry-name">${escapeHtml(entry.name)}</div>
            <div class="entry-email">${escapeHtml(entry.email)}</div>
            <div class="entry-message">${escapeHtml(entry.message)}</div>
        `;
        container.appendChild(entryDiv);
    });
}

// Escapar HTML para evitar XSS
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Manipular envio do formulário do guestbook
document.getElementById('guestbookForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = document.querySelector('input[placeholder=""]').value.trim() || 'Anônimo';
    const email = document.querySelectorAll('input[placeholder=""]')[1].value.trim();
    const message = document.querySelector('textarea[placeholder=""]').value.trim();
    
    if (!message) {
        alert('Digite uma mensagem!');
        return;
    }
    
    const entry = {
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString('pt-BR')
    };
    
    let entries = JSON.parse(localStorage.getItem('guestbookEntries') || '[]');
    entries.unshift(entry);
    entries = entries.slice(0, 50); // Manter apenas as últimas 50 entradas
    
    localStorage.setItem('guestbookEntries', JSON.stringify(entries));
    
    this.reset();
    loadGuestbookEntries();
    
    // Animação de sucesso
    const button = this.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    button.textContent = '✓ Enviado!';
    setTimeout(() => {
        button.textContent = originalText;
    }, 2000);
});

// Efeitos de hover nos links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.fontSize = '16px';
    });
    link.addEventListener('mouseleave', function() {
        this.style.fontSize = '14px';
    });
});

// Som retro (opcional - retirado para melhor experiência)
// function playRetroSound() {
//     const audioContext = new (window.AudioContext || window.webkitAudioContext)();
//     const oscillator = audioContext.createOscillator();
//     const gainNode = audioContext.createGain();
//     
//     oscillator.connect(gainNode);
//     gainNode.connect(audioContext.destination);
//     
//     oscillator.frequency.value = 800;
//     oscillator.type = 'sine';
//     
//     gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
//     gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
//     
//     oscillator.start(audioContext.currentTime);
//     oscillator.stop(audioContext.currentTime + 0.1);
// }

// Inicializar
window.addEventListener('DOMContentLoaded', function() {
    initializeCounter();
    loadGuestbookEntries();
    
    // Adicionar alguns efeitos aleatórios
    addRandomEffects();
});

// Efeitos aleatórios
function addRandomEffects() {
    // Elemento flutuante aleatório
    const smiley = document.querySelector('.smiley');
    const randomDelay = Math.random() * 0.5;
    smiley.style.animationDelay = randomDelay + 's';
    
    // Pop-up de boas-vindas retro
    const messages = [
        'Bem-vindo ao Rugemtugem!',
        'Você é visitante especial!',
        'Este site é da internet dos anos 90!',
        'Aproveite o caos!',
        'Deixe uma mensagem no guestbook!'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    console.log('%c' + randomMessage, 'color: blue; font-size: 16px; font-weight: bold;');
}

// Impedir envio duplicado de formulário
let isSubmitting = false;
document.getElementById('guestbookForm').addEventListener('submit', function(e) {
    if (isSubmitting) {
        e.preventDefault();
        return;
    }
    isSubmitting = true;
    setTimeout(() => { isSubmitting = false; }, 1000);
});

// Efeito de clique em badges
document.querySelectorAll('.badge').forEach(badge => {
    badge.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
    });
});
