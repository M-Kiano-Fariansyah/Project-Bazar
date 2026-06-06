const animatedElements = document.querySelectorAll('.drink-card, .info-card');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

document.head.insertAdjacentHTML('beforeend', `
  <style>
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  </style>
`);

const drinkCards = document.querySelectorAll('.drink-card');

drinkCards.forEach(card => {
    card.addEventListener('click', () => {
        const name = card.querySelector('.drink-name').textContent;
        showToast(`✅ "${name}" dipilih! Chat kami untuk order ya 😊`);
    });
});

const contactNumbers = document.querySelectorAll('.contact-number');
contactNumbers.forEach(numEl => {
    numEl.style.cursor = 'pointer';
    numEl.title = 'Klik untuk menyalin nomor';

    numEl.addEventListener('click', () => {
        const number = numEl.textContent.trim();
        navigator.clipboard.writeText(number).then(() => {
            showToast(`📋 Nomor ${number} tersalin!`);
        });
    });
});

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '32px',
        left: '50%',
        transform: 'translateX(-50%) translateY(20px)',
        background: '#1a3a08',
        color: '#e8d5a3',
        padding: '12px 24px',
        borderRadius: '50px',
        fontFamily: "'DM Mono', monospace",
        fontSize: '.82rem',
        letterSpacing: '.05em',
        boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
        border: '1px solid rgba(232,213,163,0.3)',
        zIndex: '9999',
        opacity: '0',
        transition: 'all 0.3s ease',
        whiteSpace: 'nowrap',
    });
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

const eventDate = new Date('2026-06-15T00:00:00');

function updateCountdown() {
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) {
        countdownEl.textContent = '🎉 Hari ini acaranya!';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.textContent =
        `⏳ ${days}h ${hours}j ${minutes}m ${seconds}d lagi`;
}

const dateStrip = document.querySelector('.date-strip');
const countdownEl = document.createElement('div');

Object.assign(countdownEl.style, {
    textAlign: 'center',
    fontFamily: "'DM Mono', monospace",
    fontSize: '.78rem',
    letterSpacing: '.08em',
    color: '#a8e060',
    padding: '8px',
    background: 'rgba(0,0,0,0.2)',
});

dateStrip.insertAdjacentElement('afterend', countdownEl);
updateCountdown();
setInterval(updateCountdown, 1000);