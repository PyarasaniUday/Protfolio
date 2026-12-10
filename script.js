document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. STICKY NAVBAR & MOBILE MENU TOGGLE
       ========================================== */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
            navLinks.classList.toggle('active');
            
            // Toggle burger/close icon
            const icon = navToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars-staggered';
            }
        });
    }

    // Close menu when clicking link
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.querySelector('i').className = 'fa-solid fa-bars-staggered';
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
            navLinks.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.querySelector('i').className = 'fa-solid fa-bars-staggered';
        }
    });


    /* ==========================================
       2. NEURAL NETWORK CANVAS BACKGROUND
       ========================================== */
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationFrameId;

        // Resize Canvas
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        }

        // Particle Blueprint
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.4; // Subtle speed
                this.vy = (Math.random() - 0.5) * 0.4;
                this.size = Math.random() * 2 + 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce off walls
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 240, 255, 0.4)';
                ctx.fill();
            }
        }

        // Mouse Tracker
        const mouse = {
            x: null,
            y: null,
            radius: 130
        };

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Initialize particles based on screen width (efficiency)
        function initParticles() {
            particles = [];
            const densityFactor = window.innerWidth < 768 ? 40 : 100;
            for (let i = 0; i < densityFactor; i++) {
                particles.push(new Particle());
            }
        }

        // Draw connections
        function drawLines() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 110) {
                        const alpha = (1 - (distance / 110)) * 0.15;
                        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }

                // Connect to mouse pointer
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = particles[i].x - mouse.x;
                    const dy = particles[i].y - mouse.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouse.radius) {
                        const alpha = (1 - (distance / mouse.radius)) * 0.25;
                        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            }
        }

        // Rendering Loop
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw grid accent
            drawGrid();

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            drawLines();
            animationFrameId = requestAnimationFrame(animate);
        }

        // Soft grid lines in the background
        function drawGrid() {
            const gridSize = 60;
            ctx.strokeStyle = 'rgba(0, 114, 255, 0.015)';
            ctx.lineWidth = 1;
            
            for (let x = 0; x < canvas.width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
                ctx.stroke();
            }
            for (let y = 0; y < canvas.height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
                ctx.stroke();
            }
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animate();
    }


    /* ==========================================
       3. DYNAMIC TYPING ANIMATION
       ========================================== */
    const typingSpan = document.getElementById('typing-text');
    const words = [
        "AI/ML Developer",
        "Generative AI Developer",
        "LLM & RAG Developer",
        "AI Agent Developer",
        "Python Developer",
        "Software Developer",
        "Problem Solver"
    ];
    let wordIndex = 0;
    let charIndex = words[0].length;
    let isDeleting = true;
    let typingSpeed = 85;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            charIndex = Math.max(0, charIndex - 1);
            typingSpeed = 42; // Smooth, crisp deleting speed
        } else {
            charIndex = Math.min(currentWord.length, charIndex + 1);
            typingSpeed = 88; // Smooth typing speed
        }

        typingSpan.textContent = currentWord.substring(0, charIndex);

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1800; // Pause at full title
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 380; // Brief pause before typing next title
        }

        setTimeout(typeEffect, typingSpeed);
    }

    if (typingSpan) {
        typingSpan.textContent = words[0];
        setTimeout(typeEffect, 1800);
    }


    /* ==========================================
       4. 3D CARD HOVER TILT EFFECT
       ========================================== */
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // Mouse relative X
            const y = e.clientY - rect.top;  // Mouse relative Y
            
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            // Limit tilt angle (max 10 degrees)
            const rotateX = ((yc - y) / yc) * 8;
            const rotateY = ((x - xc) / xc) * 8;
            
            // Bypass CSS transitions during live mouse movement for responsiveness
            card.style.transition = 'transform 0.05s linear, border-color 0.4s ease, box-shadow 0.4s ease';
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            // Restore smooth transition to snap back
            card.style.transition = 'var(--transition-smooth)';
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    });


    /* ==========================================
       5. SCROLL REVEAL OBSERVING
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px' // Trigger slightly before screen bottom
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });


    /* ==========================================
       6. SCROLL SPY ACTIVE NAVBAR HIGHLIGHTS
       ========================================== */
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-links a');

    function scrollSpy() {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Account for header size
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', scrollSpy);
    window.addEventListener('load', scrollSpy);




    /* ==========================================
       8. CERTIFICATIONS MODAL POPUP LOGIC
       ========================================== */
    const certModal = document.getElementById('cert-modal');
    const certModalImg = document.getElementById('cert-modal-img');
    const certModalImgContainer = document.getElementById('cert-modal-img-container');
    const certModalPlaceholder = document.getElementById('cert-modal-placeholder');
    const certModalPlaceholderText = document.getElementById('cert-modal-placeholder-text');
    const certModalZoomBtn = document.getElementById('cert-modal-zoom-btn');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certModalDesc = document.getElementById('cert-modal-desc');
    const certModalBadge = document.getElementById('cert-modal-badge');
    const certModalTabs = document.getElementById('cert-modal-tabs');
    const certModalNav = document.getElementById('cert-modal-nav');
    const certModalPrev = document.getElementById('cert-modal-prev');
    const certModalNext = document.getElementById('cert-modal-next');
    const certModalCounter = document.getElementById('cert-modal-counter');
    const certModalClose = document.getElementById('cert-modal-close');
    const certCardWrappers = document.querySelectorAll('.cert-card-wrapper');

    if (certModal && certCardWrappers.length > 0) {
        let activeGallery = [];
        let activeIndex = 0;

        function resetZoom() {
            if (certModalImgContainer) {
                certModalImgContainer.classList.remove('zoomed');
            }
            if (certModalZoomBtn) {
                certModalZoomBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i><span>Zoom</span>';
            }
        }

        function toggleZoom() {
            if (!certModalImgContainer || certModalImg.style.display === 'none') return;
            const isZoomed = certModalImgContainer.classList.toggle('zoomed');
            if (certModalZoomBtn) {
                certModalZoomBtn.innerHTML = isZoomed
                    ? '<i class="fa-solid fa-magnifying-glass-minus" aria-hidden="true"></i><span>Reset</span>'
                    : '<i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i><span>Zoom</span>';
            }
        }

        function renderGalleryItem(index) {
            if (!activeGallery.length) return;
            activeIndex = (index + activeGallery.length) % activeGallery.length;
            const item = activeGallery[activeIndex];
            resetZoom();

            certModalTitle.textContent = item.title || '';
            certModalDesc.textContent = item.desc || '';

            if (item.badge) {
                certModalBadge.textContent = item.badge;
                certModalBadge.style.display = 'inline-block';
            } else {
                certModalBadge.style.display = 'none';
            }

            if (item.img) {
                certModalImg.src = item.img;
                certModalImg.alt = item.title || 'Certificate Image';
                certModalImg.style.display = 'block';
                if (certModalPlaceholder) certModalPlaceholder.style.display = 'none';
                if (certModalZoomBtn) certModalZoomBtn.style.display = 'inline-flex';
            } else {
                certModalImg.removeAttribute('src');
                certModalImg.style.display = 'none';
                if (certModalPlaceholder) {
                    certModalPlaceholder.style.display = 'flex';
                    if (certModalPlaceholderText) {
                        certModalPlaceholderText.textContent = item.note || 'Certificate image pending upload.';
                    }
                }
                if (certModalZoomBtn) certModalZoomBtn.style.display = 'none';
            }

            if (certModalTabs) {
                const tabBtns = certModalTabs.querySelectorAll('.cert-modal-tab');
                tabBtns.forEach((btn, idx) => {
                    btn.classList.toggle('active', idx === activeIndex);
                });
            }

            if (certModalCounter) {
                certModalCounter.textContent = `${activeIndex + 1} / ${activeGallery.length}`;
            }
        }

        function openCertModal(items, startIndex = 0) {
            activeGallery = items;
            const hasMultiple = activeGallery.length > 1;

            if (certModalTabs) {
                certModalTabs.innerHTML = '';
                if (hasMultiple) {
                    activeGallery.forEach((item, idx) => {
                        const tab = document.createElement('button');
                        tab.type = 'button';
                        tab.className = 'cert-modal-tab';
                        tab.textContent = item.label || item.title || `Item ${idx + 1}`;
                        tab.addEventListener('click', (e) => {
                            e.stopPropagation();
                            renderGalleryItem(idx);
                        });
                        certModalTabs.appendChild(tab);
                    });
                    certModalTabs.style.display = 'flex';
                } else {
                    certModalTabs.style.display = 'none';
                }
            }

            if (certModalNav) {
                certModalNav.style.display = hasMultiple ? 'flex' : 'none';
            }

            renderGalleryItem(startIndex);
            certModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock background scrolling
        }

        function closeCertModal() {
            resetZoom();
            certModal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }

        // Bind click events to wrappers
        certCardWrappers.forEach(wrapper => {
            wrapper.addEventListener('click', (e) => {
                // Allow native expand/collapse inside <details> or navigation via links
                if (e.target.closest('details') || e.target.closest('a')) {
                    return;
                }

                const pageLink = wrapper.getAttribute('data-cert-link');
                if (pageLink) {
                    window.location.href = pageLink;
                    return;
                }

                const galleryAttr = wrapper.getAttribute('data-cert-gallery');
                let items = [];
                if (galleryAttr) {
                    try {
                        items = JSON.parse(galleryAttr);
                    } catch (err) {
                        items = [];
                    }
                }

                if (!items.length) {
                    items = [{
                        title: wrapper.getAttribute('data-cert-title'),
                        desc: wrapper.getAttribute('data-cert-desc'),
                        img: wrapper.getAttribute('data-cert-img'),
                        badge: wrapper.getAttribute('data-cert-badge')
                    }];
                }

                const indexTrigger = e.target.closest('[data-gallery-index]');
                const startIndex = indexTrigger ? parseInt(indexTrigger.getAttribute('data-gallery-index'), 10) || 0 : 0;

                openCertModal(items, startIndex);
            });
        });

        if (certModalZoomBtn) {
            certModalZoomBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleZoom();
            });
        }

        if (certModalImg) {
            certModalImg.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleZoom();
            });
        }

        if (certModalPrev) {
            certModalPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                renderGalleryItem(activeIndex - 1);
            });
        }

        if (certModalNext) {
            certModalNext.addEventListener('click', (e) => {
                e.stopPropagation();
                renderGalleryItem(activeIndex + 1);
            });
        }

        // Close button click
        if (certModalClose) {
            certModalClose.addEventListener('click', (e) => {
                e.stopPropagation();
                closeCertModal();
            });
        }

        // Outside click (backdrop click)
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) {
                closeCertModal();
            }
        });

        // Escape and Arrow key navigation
        document.addEventListener('keydown', (e) => {
            if (!certModal.classList.contains('active')) return;
            if (e.key === 'Escape') {
                closeCertModal();
            } else if (e.key === 'ArrowLeft' && activeGallery.length > 1) {
                renderGalleryItem(activeIndex - 1);
            } else if (e.key === 'ArrowRight' && activeGallery.length > 1) {
                renderGalleryItem(activeIndex + 1);
            }
        });
    }

    /* ==========================================
       9. PROFILE IMAGE LIGHTBOX MODAL LOGIC
       ========================================== */
    const profileAvatar = document.getElementById('profile-avatar');
    const profileModal = document.getElementById('profile-modal');
    const profileModalClose = document.getElementById('profile-modal-close');

    if (profileAvatar && profileModal) {
        // Open Profile Modal function
        function openProfileModal() {
            profileModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock background scrolling
        }

        // Close Profile Modal function
        function closeProfileModal() {
            profileModal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }

        // Bind click event to profile avatar
        profileAvatar.addEventListener('click', (e) => {
            e.stopPropagation();
            openProfileModal();
        });

        // Close button click
        if (profileModalClose) {
            profileModalClose.addEventListener('click', (e) => {
                e.stopPropagation();
                closeProfileModal();
            });
        }

        // Outside click (backdrop click)
        profileModal.addEventListener('click', (e) => {
            if (e.target === profileModal) {
                closeProfileModal();
            }
        });

        // Escape key close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && profileModal.classList.contains('active')) {
                closeProfileModal();
            }
        });
    }
});
