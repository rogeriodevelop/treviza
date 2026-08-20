/* ==========================================================================
   TREVIZA FOODS - SCRIPT & UX INTERACTIONS
   Landing Page Guide V2 Functional & Animation Framework
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // === 1. Preloader Fadeout ===
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 500);
        });
        // Safety fallback
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 2200);
    }

    // === 2. Sticky Header & Active Nav Item Tracking ===
    const header = document.getElementById('header');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section[id]');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Add scrolled class for glass blur header
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link tracking based on scroll position
        let currentSectionId = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 140;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // === 3. Mobile Navigation Drawer Toggle ===
    const mobileToggle = document.getElementById('mobileToggle');
    const mainNav = document.getElementById('mainNav');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
        });

        // Close on nav link click
        navItems.forEach((link) => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // === 4. Smooth Anchor Scrolling with Header Offset & Product Auto-select ===
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#' || !targetId) return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // If button has data-product, pre-select in contact form dropdown
                const prod = anchor.getAttribute('data-product');
                if (prod) {
                    const selectEl = document.getElementById('custInterest');
                    if (selectEl) {
                        for (let i = 0; i < selectEl.options.length; i++) {
                            if (selectEl.options[i].value.toLowerCase().includes(prod.toLowerCase())) {
                                selectEl.selectedIndex = i;
                                break;
                            }
                        }
                    }
                    const nameInput = document.getElementById('custName');
                    if (nameInput) {
                        setTimeout(() => nameInput.focus(), 600);
                    }
                }
            }
        });
    });

    // === 5. FAQ Accordion Interaction (Element 9) ===
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
        const questionBtn = item.querySelector('.faq-question');
        if (questionBtn) {
            questionBtn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close other items
                faqItems.forEach((otherItem) => {
                    otherItem.classList.remove('active');
                });

                // Toggle current
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // === 6. Hero Subtle Floating Particles ===
    const particlesContainer = document.getElementById('heroParticles');
    if (particlesContainer) {
        const particleCount = 20;
        for (let i = 0; i < particleCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('hero-particle');
            dot.style.left = `${Math.random() * 100}%`;
            dot.style.animationDuration = `${7 + Math.random() * 6}s`;
            dot.style.animationDelay = `${Math.random() * 5}s`;
            const size = `${2 + Math.random() * 3}px`;
            dot.style.width = size;
            dot.style.height = size;
            particlesContainer.appendChild(dot);
        }
    }

    // === 7. Scroll Reveal Animation (AOS implementation) ===
    const aosElements = document.querySelectorAll('[data-aos]');

    function checkAOS() {
        const triggerBottom = window.innerHeight * 0.88;
        aosElements.forEach((el) => {
            const elTop = el.getBoundingClientRect().top;
            const delay = parseInt(el.getAttribute('data-aos-delay') || '0', 10);

            if (elTop < triggerBottom) {
                if (delay > 0) {
                    setTimeout(() => {
                        el.classList.add('revealed');
                    }, delay);
                } else {
                    el.classList.add('revealed');
                }
            }
        });
    }

    window.addEventListener('scroll', checkAOS, { passive: true });
    checkAOS();

    // === 8. Contact Form Dispatch with WhatsApp Option ===
    const contactForm = document.getElementById('actualContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('custName').value.trim();
            const phone = document.getElementById('custPhone').value.trim();
            const interest = document.getElementById('custInterest').value;
            const message = document.getElementById('custMessage').value.trim();

            const formattedMsg = encodeURIComponent(
                `🌶️ *SOLICITAÇÃO / PEDIDO - SITE TREVIZA*\n\n` +
                `👤 *Nome:* ${name}\n` +
                `📱 *Telefone/WhatsApp:* ${phone}\n` +
                `📋 *Interesse:* ${interest}\n\n` +
                `💬 *Mensagem:* ${message}`
            );

            // Open WhatsApp with official prefilled message
            window.open(`https://wa.me/5500000000000?text=${formattedMsg}`, '_blank');

            // Feedback button
            const submitBtn = document.getElementById('btnSubmitForm');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>✓ Solicitação Enviada!</span>`;
            submitBtn.style.background = '#25d366';

            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.style.background = '';
                contactForm.reset();
            }, 3500);
        });
    }
});
