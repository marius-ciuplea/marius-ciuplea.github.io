// --- 1. SELECTARE ELEMENTE ---
    const navbar = document.querySelector('nav');
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-links');
    
    // Setare automată An
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Variabile pentru controlul Scroll-ului
    let isAutoScrolling = false; 
    let scrollTimeout; // Variabilă pentru a ține minte cronometrul

    // --- 2. LOGICA HAMBURGER MENU ---
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // --- 3. SCROLL PERFECT (JS) ---
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // A. OPRIM ORICE CRONOMETRU ANTERIOR (Aici e fix-ul pentru click multiplu)
            clearTimeout(scrollTimeout);

            // B. Setăm flag-ul și forțăm bara să apară
            isAutoScrolling = true;
            navbar.classList.remove('nav-hidden'); // O aducem pe ecran instant

            // C. Închidem meniul de mobil
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navHeight = navbar.offsetHeight; 
                const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // D. Setăm un NOU cronometru
                // Mărim puțin timpul la 1200ms pentru siguranță la scroll-uri lungi
                scrollTimeout = setTimeout(() => {
                    isAutoScrolling = false;
                }, 1200);
            }
        });
    });

    // --- 4. LOGICA SMART SCROLL (HIDE ON SCROLL) ---
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        // Dacă suntem în mod "Auto Scroll" (din click), IEȘIM IMEDIAT.
        // Nu lăsăm funcția de ascundere să ruleze deloc.
        if (isAutoScrolling) return;

        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const isMenuOpen = navMenu.classList.contains('active');

        if (isMenuOpen) return;

        // Ascundem navbar-ul doar la scroll manual
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.classList.add('nav-hidden');
        } else {
            navbar.classList.remove('nav-hidden');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    const readMoreBtn = document.getElementById('read-more-btn');
    const aboutContainer = document.getElementById('about-text-container');

    if (readMoreBtn) {
        readMoreBtn.addEventListener('click', () => {
            // 1. Comutăm clasa .expanded pe container
            aboutContainer.classList.toggle('expanded');

            // 2. Schimbăm textul butonului
            if (aboutContainer.classList.contains('expanded')) {
                readMoreBtn.textContent = "Read Less";
            } else {
                readMoreBtn.textContent = "Read More";
                
                // Opțional: Când dai "Read Less", te duce înapoi la începutul textului
                // ca să nu rămâi pierdut jos.
                 const offset = 150; // Ajustare ca să nu intre sub navbar
                 const targetPosition = aboutContainer.getBoundingClientRect().top + window.scrollY - offset;
                 window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    }