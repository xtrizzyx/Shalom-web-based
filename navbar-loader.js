// Navbar Loader - Dynamically loads navbar.html into all pages

// Function to load navbar
function loadNavbar() {
    fetch('navbar.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Navbar file not found');
            }
            return response.text();
        })
        .then(data => {
            // Insert navbar at the beginning of body
            document.body.insertAdjacentHTML('afterbegin', data);
            
            // Initialize Bootstrap components
            initializeNavbar();
        })
        .catch(error => {
            console.error('Error loading navbar:', error);
        });
}

// Initialize navbar functionality
function initializeNavbar() {
    // Set active navigation link based on current page
    setActiveNavLink();
    
    // Add scroll effect
    addScrollEffect();
    
    // Close mobile menu on link click
    closeMobileMenuOnClick();
}

// Set active navigation link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'home.html';
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === 'index.html' && linkPage === 'home.html') ||
            (currentPage === '' && linkPage === 'home.html')) {
            link.classList.add('active');
        }
    });
}

// Add navbar scroll effect
function addScrollEffect() {
    const navbar = document.getElementById('mainNavbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        const currentScrollPosition = window.pageYOffset;
        
        if (currentScrollPosition > 50) {
            navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            navbar.style.transition = 'box-shadow 0.3s ease';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

// Close mobile menu when clicking on links
function closeMobileMenuOnClick() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
}

// Refresh and redirect function for brand/logo click
function refreshAndRedirect(event, url) {
    event.preventDefault();
    window.location.href = url;
    setTimeout(() => {
        window.location.reload();
    }, 10);
}

// Load navbar when DOM is ready
document.addEventListener('DOMContentLoaded', loadNavbar);