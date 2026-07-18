document.addEventListener('DOMContentLoaded', function() {
    const loginCard = document.querySelector('.login-card');
    const container = document.querySelector('.container');
    
    // 3D tilt effect on mouse move
    container.addEventListener('mousemove', function(e) {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        loginCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(50px)`;
    });
    
    // Reset transform on mouse leave
    container.addEventListener('mouseleave', function() {
        loginCard.style.transform = 'rotateX(5deg) rotateY(-5deg) translateZ(0px)';
    });
    
    // Form submission
    const form = document.querySelector('.login-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        if (email && password) {
            // Add loading state
            const btn = document.querySelector('.login-btn');
            btn.textContent = 'Signing In...';
            btn.style.background = 'linear-gradient(135deg, #e0a800 0%, #cc9a00 100%)';
            
            // Simulate login process
            setTimeout(() => {
                alert('Login successful! (This is a demo)');
                btn.textContent = 'Sign In';
                btn.style.background = 'linear-gradient(135deg, #ffc107 0%, #ffb300 100%)';
            }, 1500);
        }
    });
    
    // Input focus effects
    const inputs = document.querySelectorAll('.input-group input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateZ(10px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateZ(0px)';
        });
    });
});