
        // Create floating particles
        function createParticles() {
            const container = document.getElementById('particles');
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 3 + 's';
                container.appendChild(particle);
            }
        }
        createParticles();

        // Input label animation
        const inputs = document.querySelectorAll('.form-input');
        inputs.forEach(input => {
            const group = input.parentElement;
            
            input.addEventListener('focus', () => {
                group.classList.add('focused');
            });

            input.addEventListener('blur', () => {
                group.classList.remove('focused');
                if (input.value) {
                    group.classList.add('filled');
                } else {
                    group.classList.remove('filled');
                }
            });

            // Check initial state
            if (input.value) {
                group.classList.add('filled');
            }
        });

        // Form submission
        const form = document.getElementById('contactForm');
        const successMessage = document.getElementById('successMessage');
        const resetBtn = document.getElementById('resetBtn');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulate sending
            const btn = form.querySelector('button[type="submit"]');
            btn.innerHTML = `
                <span class="relative z-10 flex items-center justify-center gap-2">
                    <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                </span>
            `;

            setTimeout(() => {
                form.classList.add('hidden');
                successMessage.classList.remove('hidden');
            }, 1500);
        });

        resetBtn.addEventListener('click', () => {
            form.reset();
            inputs.forEach(input => {
                input.parentElement.classList.remove('filled');
            });
            form.classList.remove('hidden');
            successMessage.classList.add('hidden');
            
            const btn = form.querySelector('button[type="submit"]');
            btn.innerHTML = `
                <span class="relative z-10 flex items-center justify-center gap-2">
                    Send Message
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                    </svg>
                </span>
            `;
        });