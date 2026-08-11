/**
 * PresentationDeck Engine
 * Handles slide navigation, keyboard controls, dynamic theme adjustments,
 * touch swipe support, and pagination dots.
 */
class PresentationDeck {
    constructor() {
        this.slides = Array.from(document.querySelectorAll('.slide'));
        this.totalSlides = this.slides.length;
        this.currentIndex = 0;

        // Navigation UI elements
        this.navDotsContainer = document.getElementById('navDots');
        this.slideCounter = document.getElementById('slideCounter');
        this.prevArrow = document.getElementById('prevArrow');
        this.nextArrow = document.getElementById('nextArrow');
        
        this.dots = [];

        this.init();
    }

    init() {
        if (this.totalSlides === 0) return;
        this.buildNavDots();
        this.bindEvents();
        this.updateState();
        this.bindStepInteractions();
        this.bindTocInteractions();
    }

    /** Wire up click-to-jump on table-of-contents / agenda items */
    bindTocInteractions() {
        document.querySelectorAll('[data-goto]').forEach((item) => {
            item.setAttribute('role', 'button');
            item.setAttribute('tabindex', '0');
            const jump = () => {
                const target = parseInt(item.dataset.goto, 10) - 1;
                if (!Number.isNaN(target)) this.goToSlide(target);
            };
            item.addEventListener('click', jump);
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    jump();
                }
            });
        });
    }

    /** Wire up click-to-reveal detail panels on workflow-diagram steps */
    bindStepInteractions() {
        document.querySelectorAll('.workflow-diagram').forEach((diagram) => {
            const steps = Array.from(diagram.querySelectorAll('.state-step[data-detail]'));
            if (steps.length === 0) return;

            const detailPanel = diagram.parentElement.querySelector('.wf-detail');
            diagram.classList.add('has-interaction');

            steps.forEach((step) => {
                step.setAttribute('role', 'button');
                step.setAttribute('tabindex', '0');
                const select = () => {
                    steps.forEach((s) => s.classList.remove('is-active'));
                    step.classList.add('is-active');
                    diagram.classList.add('is-focused');
                    if (detailPanel) {
                        const tag = step.querySelector('.state-label')?.textContent || '';
                        detailPanel.innerHTML = `<span class="wf-detail-tag">${tag}</span><span>${step.dataset.detail}</span>`;
                        detailPanel.classList.add('show');
                    }
                };
                step.addEventListener('click', select);
                step.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        select();
                    }
                });
            });
        });
    }

    /** Build dynamic pagination dots */
    buildNavDots() {
        if (!this.navDotsContainer) return;
        this.navDotsContainer.innerHTML = '';
        this.dots = this.slides.map((_, index) => {
            const dot = document.createElement('div');
            dot.className = `nav-dot${index === 0 ? ' active' : ''}`;
            dot.setAttribute('role', 'button');
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.addEventListener('click', () => this.goToSlide(index));
            this.navDotsContainer.appendChild(dot);
            return dot;
        });
    }

    /** Bind all event listeners (Click, Keydown, Touch Swipe) */
    bindEvents() {
        if (this.prevArrow) {
            this.prevArrow.addEventListener('click', () => this.prevSlide());
        }
        if (this.nextArrow) {
            this.nextArrow.addEventListener('click', () => this.nextSlide());
        }

        // Keyboard Controls
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));

        // Touch Swipe Controls
        let touchStartX = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) this.nextSlide();
                else this.prevSlide();
            }
        }, { passive: true });
    }

    /** Keyboard navigation handler */
    handleKeyDown(e) {
        switch (e.key) {
            case 'ArrowRight':
            case ' ':
            case 'PageDown':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'ArrowLeft':
            case 'PageUp':
                e.preventDefault();
                this.prevSlide();
                break;
            case 'Home':
                e.preventDefault();
                this.goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                this.goToSlide(this.totalSlides - 1);
                break;
        }
    }

    /** Go to a specific slide index */
    goToSlide(index) {
        if (index < 0 || index >= this.totalSlides || index === this.currentIndex) return;
        this.currentIndex = index;
        this.updateState();
    }

    /** Go to next slide (loops around) */
    nextSlide() {
        this.goToSlide((this.currentIndex + 1) % this.totalSlides);
    }

    /** Go to previous slide (loops around) */
    prevSlide() {
        this.goToSlide((this.currentIndex - 1 + this.totalSlides) % this.totalSlides);
    }

    /** Synchronize UI elements, active slide states, and theme mode */
    updateState() {
        // Update active slide visibility & ARIA state
        this.slides.forEach((slide, index) => {
            const isActive = index === this.currentIndex;
            slide.classList.toggle('active', isActive);
            slide.setAttribute('aria-hidden', !isActive);
        });

        // Update pagination dots
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });

        // Update slide counter text
        if (this.slideCounter) {
            const currentFormatted = String(this.currentIndex + 1).padStart(2, '0');
            const totalFormatted = String(this.totalSlides).padStart(2, '0');
            this.slideCounter.textContent = `${currentFormatted} / ${totalFormatted}`;
        }

        // Automatic theme styling adjustment for controls (Light vs Dark background)
        const activeSlide = this.slides[this.currentIndex];
        const isLight = activeSlide.dataset.theme === 'light' || 
                       activeSlide.classList.contains('bg-pattern-cream');

        const controls = [...this.dots, this.slideCounter, this.prevArrow, this.nextArrow].filter(Boolean);
        controls.forEach(ctrl => ctrl.classList.toggle('dark', isLight));
    }
}

// Initialize presentation engine on DOMReady
document.addEventListener('DOMContentLoaded', () => {
    window.deck = new PresentationDeck();
});