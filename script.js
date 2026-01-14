// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    
    // Radio Player Functionality
    const playButtons = document.querySelectorAll('.play-btn');
    
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            const station = this.dataset.station;
            const icon = this.querySelector('i');
            
            if (this.classList.contains('playing')) {
                // Stop playing
                this.classList.remove('playing');
                this.classList.remove('btn-danger');
                this.classList.add('btn-success');
                icon.classList.remove('bi-stop-fill');
                icon.classList.add('bi-play-fill');
                this.innerHTML = '<i class="bi bi-play-fill"></i> Play';
                
                console.log(`Stopped ${station} station`);
            } else {
                // Start playing - stop all other players first
                playButtons.forEach(btn => {
                    if (btn.classList.contains('playing')) {
                        btn.classList.remove('playing');
                        btn.classList.remove('btn-danger');
                        btn.classList.add('btn-success');
                        const btnIcon = btn.querySelector('i');
                        btnIcon.classList.remove('bi-stop-fill');
                        btnIcon.classList.add('bi-play-fill');
                        btn.innerHTML = '<i class="bi bi-play-fill"></i> Play';
                    }
                });
                
                // Start this player
                this.classList.add('playing');
                this.classList.remove('btn-success');
                this.classList.add('btn-danger');
                icon.classList.remove('bi-play-fill');
                icon.classList.add('bi-stop-fill');
                this.innerHTML = '<i class="bi bi-stop-fill"></i> Stop';
                
                console.log(`Playing ${station} station`);
                
                // Here you would integrate your actual audio stream
                // Example: playAudioStream(station);
            }
        });
    });
    
    // Volume Controls
    const volumeSliders = document.querySelectorAll('input[type="range"]');
    
    volumeSliders.forEach(slider => {
        slider.addEventListener('input', function() {
            const volume = this.value;
            console.log(`Volume set to: ${volume}%`);
            // Here you would set the actual audio volume
            // Example: audioElement.volume = volume / 100;
        });
    });
    
    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Form validation
            if (!name || !email || !subject || !message) {
                showAlert('Please fill in all required fields', 'danger');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showAlert('Please enter a valid email address', 'danger');
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="loading"></span> Sending...';
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                console.log('Form submitted:', { name, email, phone, subject, message });
                
                // Reset form
                contactForm.reset();
                
                // Show success message
                showAlert('Thank you! Your message has been sent successfully.', 'success');
                
                // Reset button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 2000);
        });
    }
    
    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Active Navigation Link
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Navbar Scroll Effect
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.card, .station-card').forEach(el => {
        observer.observe(el);
    });
});

// Helper Functions
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Audio Stream Integration (placeholder)
function playAudioStream(station) {
    // This is where you would integrate your actual radio stream
    // Example using HTML5 Audio API:
    /*
    const audio = new Audio();
    audio.src = `https://your-stream-url.com/${station}`;
    audio.play();
    */
    
    console.log(`Audio stream for ${station} would play here`);
}

// Update current time
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: true, 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    const timeElements = document.querySelectorAll('.current-time');
    timeElements.forEach(el => {
        el.textContent = timeString;
    });
}

// Update time every minute
setInterval(updateTime, 60000);
updateTime();

// Console welcome message
console.log('%c Welcome to Shalom Suriname! ', 'background: #0d6efd; color: white; font-size: 16px; padding: 10px;');
console.log('Website developed with Bootstrap 5, HTML5, CSS3, and JavaScript');