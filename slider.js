/* Image Slider Component JavaScript */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all sliders on the page
    const sliders = document.querySelectorAll('.image-slider');
    
    sliders.forEach(slider => {
        initializeSlider(slider);
    });
});

function initializeSlider(slider) {
    const container = slider.querySelector('.slider-container');
    const slides = slider.querySelectorAll('.slider-image');
    const prevBtn = slider.querySelector('.slider-btn.prev');
    const nextBtn = slider.querySelector('.slider-btn.next');
    const indicatorsContainer = slider.querySelector('.slider-indicators');
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    
    // Create indicators if they don't exist
    if (!indicatorsContainer) {
        createIndicators(slider, totalSlides);
    }
    
    const indicators = slider.querySelectorAll('.slider-indicator');
    
    // Set up event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => navigateSlide(-1));
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => navigateSlide(1));
    }
    
    // Add indicator click events
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
    });
    
    // Touch/swipe functionality for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    slider.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
    
    // Mouse drag functionality for desktop
    let mouseDownX = 0;
    let mouseUpX = 0;
    
    slider.addEventListener('mousedown', e => {
        mouseDownX = e.clientX;
        slider.addEventListener('mouseup', handleMouseUp);
    });
    
    function handleMouseUp(e) {
        mouseUpX = e.clientX;
        handleSwipe(true); // Pass true to indicate mouse interaction
        slider.removeEventListener('mouseup', handleMouseUp);
    }
    
    function handleSwipe(isMouse = false) {
        const threshold = isMouse ? 50 : 50; // Minimum distance for swipe
        
        if (isMouse) {
            if (mouseDownX - mouseUpX > threshold) {
                // Swipe left - next slide
                navigateSlide(1);
            } else if (mouseUpX - mouseDownX > threshold) {
                // Swipe right - previous slide
                navigateSlide(-1);
            }
        } else {
            if (touchStartX - touchEndX > threshold) {
                // Swipe left - next slide
                navigateSlide(1);
            } else if (touchEndX - touchStartX > threshold) {
                // Swipe right - previous slide
                navigateSlide(-1);
            }
        }
    }
    
    // Auto-advance functionality (optional)
    let autoPlayInterval;
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            navigateSlide(1);
        }, 5000); // Change slide every 5 seconds
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }
    
    // Start auto-play if enabled
    // startAutoPlay();
    
    // Pause auto-play on hover or touch
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);
    
    // Navigation functions
    function navigateSlide(direction) {
        currentIndex += direction;
        
        if (currentIndex >= totalSlides) {
            currentIndex = 0;
        } else if (currentIndex < 0) {
            currentIndex = totalSlides - 1;
        }
        
        updateSlider();
    }
    
    function goToSlide(index) {
        currentIndex = index;
        updateSlider();
    }
    
    function updateSlider() {
        // Update the slider position - corrected calculation
        const translateX = -currentIndex * 100;
        container.style.transform = `translateX(${translateX}%)`;
        
        // Update active indicator
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
    }
    
    // Initialize the first slide as active
    if (indicators.length > 0) {
        indicators[0].classList.add('active');
    }
}

function createIndicators(slider, totalSlides) {
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'slider-indicators';
    
    for (let i = 0; i < totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'slider-indicator';
        indicator.dataset.index = i;
        indicatorsContainer.appendChild(indicator);
    }
    
    slider.appendChild(indicatorsContainer);
}