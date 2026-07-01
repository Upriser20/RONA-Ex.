(function() {
    // ===== LOADING =====
    const loadingPage = document.getElementById('loading-page');
    const progressBar = document.getElementById('progress-bar');
    const mainNav = document.getElementById('main-nav');

    let progress = 0;
    const interval = setInterval(() => {
        progress += 1;
        progressBar.style.width = progress + '%';
        if (progress >= 100) {
            clearInterval(interval);
            loadingPage.classList.add('hidden');
            setTimeout(() => {
                loadingPage.style.display = 'none';
                mainNav.style.display = 'block';
                mainNav.style.animation = 'fadeInDown 0.4s ease';
                checkSession();
            }, 400);
        }
    }, 28);

    // ===== NAV SCROLL =====
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) mainNav.classList.add('scrolled');
        else mainNav.classList.remove('scrolled');
    });

    // ===== MOBILE MENU =====
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMobileBtn = document.getElementById('closeMobileMenu');

    function openMobileMenu() {
        mobileOverlay.classList.add('active');
        mobileOverlay.style.display = 'block';
        mobileMenu.classList.add('open');
        hamburger.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileOverlay.classList.remove('active');
        mobileOverlay.style.display = 'none';
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        if (mobileMenu.classList.contains('open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    closeMobileBtn.addEventListener('click', closeMobileMenu);
    mobileOverlay.addEventListener('click', closeMobileMenu);

    document.querySelectorAll('.mobile-menu .menu-links a').forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu();
            document.querySelectorAll('.mobile-menu .menu-links a').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ===== DESKTOP NAV ACTIVE STATE =====
    document.querySelectorAll('#desktopNav a').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelectorAll('#desktopNav a').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
        });
    });

    // ===== AUTH SYSTEM =====
    const USERS_KEY = 'ronaex_users';
    const SESSION_KEY = 'ronaex_session';

    const authButtons = document.getElementById('authButtons');
    const profileSection = document.getElementById('profileSection');
    const profileName = document.getElementById('profileName');
    const profileAvatar = document.getElementById('profileAvatar');
    const greetingUser = document.getElementById('greetingUser');
    const profileDropdown = document.getElementById('profileDropdown');
    const profileBtn = document.getElementById('profileBtn');

    const mobileAuthButtons = document.getElementById('mobileAuthButtons');
    const mobileProfileSection = document.getElementById('mobileProfileSection');
    const mobileProfileName = document.getElementById('mobileProfileName');
    const mobileProfileAvatar = document.getElementById('mobileProfileAvatar');

    const signInModal = document.getElementById('signInModal');
    const registerModal = document.getElementById('registerModal');
    const signInTrigger = document.getElementById('signInTrigger');
    const registerTrigger = document.getElementById('registerTrigger');
    const mobileSignIn = document.getElementById('mobileSignIn');
    const mobileRegister = document.getElementById('mobileRegister');
    const ctaCreateAccount = document.getElementById('ctaCreateAccount');
    const ctaDemo = document.getElementById('ctaDemo');

    function getUsers() {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function getSession() {
        return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
    }

    function setSession(user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }

    function clearSession() {
        localStorage.removeItem(SESSION_KEY);
    }

    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateUI(user) {
        if (user) {
            authButtons.style.display = 'none';
            profileSection.style.display = 'block';
            const initial = user.name.charAt(0).toUpperCase();
            profileName.textContent = user.name;
            profileAvatar.textContent = initial;
            greetingUser.textContent = user.name;

            mobileAuthButtons.style.display = 'none';
            mobileProfileSection.style.display = 'block';
            mobileProfileName.textContent = user.name;
            mobileProfileAvatar.textContent = initial;
        } else {
            authButtons.style.display = 'flex';
            profileSection.style.display = 'none';
            greetingUser.textContent = 'Charles';
            mobileAuthButtons.style.display = 'block';
            mobileProfileSection.style.display = 'none';
        }
    }

    function checkSession() {
        const user = getSession();
        if (user) {
            const users = getUsers();
            const found = users.find(u => u.email === user.email);
            if (found) {
                updateUI(found);
                return;
            } else {
                clearSession();
            }
        }
        updateUI(null);
    }

    // Modal functions
    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    signInTrigger.addEventListener('click', (e) => { e.preventDefault();
        openModal(signInModal); });
    registerTrigger.addEventListener('click', (e) => { e.preventDefault();
        openModal(registerModal); });
    mobileSignIn.addEventListener('click', (e) => { e.preventDefault();
        closeMobileMenu();
        openModal(signInModal); });
    mobileRegister.addEventListener('click', (e) => { e.preventDefault();
        closeMobileMenu();
        openModal(registerModal); });
    ctaCreateAccount.addEventListener('click', (e) => { e.preventDefault();
        openModal(registerModal); });
    ctaDemo.addEventListener('click', (e) => { e.preventDefault();
        alert('Demo request form would open here.'); });

    document.getElementById('closeSignIn').addEventListener('click', () => closeModal(signInModal));
    document.getElementById('closeRegister').addEventListener('click', () => closeModal(registerModal));

    document.getElementById('switchToRegister').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(signInModal);
        openModal(registerModal);
    });
    document.getElementById('switchToSignIn').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(registerModal);
        openModal(signInModal);
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) closeModal(this);
        });
    });

    // Register
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirm').value;
        const errorEl = document.getElementById('registerError');
        const successEl = document.getElementById('registerSuccess');

        if (password !== confirm || password.length < 6) {
            errorEl.style.display = 'block';
            errorEl.textContent = 'Passwords do not match or are too short (min 6 chars).';
            successEl.style.display = 'none';
            return;
        }
        let users = getUsers();
        if (users.find(u => u.email === email)) {
            errorEl.style.display = 'block';
            errorEl.textContent = 'Email already registered. Please sign in.';
            successEl.style.display = 'none';
            return;
        }
        users.push({ name, email, password });
        saveUsers(users);
        errorEl.style.display = 'none';
        successEl.style.display = 'block';
        successEl.textContent = 'Account created! Please sign in.';

        document.getElementById('regName').value = '';
        document.getElementById('regEmail').value = '';
        document.getElementById('regPassword').value = '';
        document.getElementById('regConfirm').value = '';

        setTimeout(() => {
            closeModal(registerModal);
            document.getElementById('signInEmail').value = email;
            openModal(signInModal);
            successEl.style.display = 'none';
        }, 1500);
    });

    // Sign In
    document.getElementById('signInForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('signInEmail').value.trim();
        const password = document.getElementById('signInPassword').value;
        const errorEl = document.getElementById('signInError');

        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
            errorEl.style.display = 'block';
            return;
        }
        errorEl.style.display = 'none';
        setSession(user);
        updateUI(user);
        closeModal(signInModal);
        document.getElementById('signInEmail').value = '';
        document.getElementById('signInPassword').value = '';
        alert('Welcome back, ' + user.name + '!');
        scrollToTop();
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to sign out?')) {
            clearSession();
            updateUI(null);
            profileDropdown.classList.remove('active');
            alert('You have been signed out.');
            scrollToTop();
        }
    });

    document.getElementById('mobileLogoutBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to sign out?')) {
            clearSession();
            updateUI(null);
            closeMobileMenu();
            alert('You have been signed out.');
            scrollToTop();
        }
    });

    // Profile dropdown
    profileBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        profileDropdown.classList.toggle('active');
    });

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.profile-wrapper')) {
            profileDropdown.classList.remove('active');
        }
    });

    document.querySelectorAll('.profile-dropdown .dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                profileDropdown.classList.remove('active');
            }
        });
    });

    console.log('RonaEx · Light mode only | Full Auth System');
})();