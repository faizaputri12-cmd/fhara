document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-celebrate');
    if (btn) {
        btn.addEventListener('click', celebrate);
    }
});

function celebrate(e) {
    const container = document.querySelector('.container');
    
    // Kita perbanyak jumlah konfetinya biar makin meriah (dari 20 jadi 35)
    for (let i = 0; i < 35; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Warna warni cerah ala pesta ultah
        const colors = ['#ff4757', '#ffa502', '#2ed573', '#1e90ff', '#9b59b6', '#ff6b81'];
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Jangkauan ledakan konfeti kita bikin lebih luas
        const x = (Math.random() - 0.5) * 300 + 'px';
        const y = (Math.random() - 0.5) * 300 + 'px';
        confetti.style.setProperty('--x', x);
        confetti.style.setProperty('--y', y);
        
        confetti.style.left = (e.clientX - container.getBoundingClientRect().left) + 'px';
        confetti.style.top = (e.clientY - container.getBoundingClientRect().top) + 'px';
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 800);
    }
}