document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navbar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for Scroll Animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Optional: animate only once
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 3. Before/After Image Comparison Slider
    const sliderInput = document.querySelector('.slider-range');
    const sliderHandle = document.querySelector('.slider-handle');
    const comparisonAfter = document.querySelector('.comparison-after');
    const comparisonAfterImg = comparisonAfter ? comparisonAfter.querySelector('img') : null;

    if (sliderInput && sliderHandle && comparisonAfter) {
        
        // Setup initial width calculation to maintain image aspect ratio
        const updateSliderParams = () => {
            const container = document.querySelector('.comparison-slider');
            if (container && comparisonAfterImg) {
                const width = container.offsetWidth;
                comparisonAfterImg.style.width = width + 'px';
            }
        };

        window.addEventListener('resize', updateSliderParams);
        updateSliderParams(); // Initial setup

        sliderInput.addEventListener('input', (e) => {
            const value = e.target.value;
            // Update the width of the after container (masking it)
            comparisonAfter.style.width = `${value}%`;
            // Update the position of the handle
            sliderHandle.style.left = `${value}%`;
        });
    }

    // 4. Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            // Check if this header is already active
            const isActive = header.classList.contains('active');
            
            // Close all accordions
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                header.classList.add('active');
                const content = header.nextElementSibling;
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});
