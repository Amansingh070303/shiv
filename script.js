// script.js

document.addEventListener("DOMContentLoaded", () => {

    // --- 1. Loader ---
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800);
    });

    // --- 2. Dark Mode Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;

    // Check local storage or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlEl.classList.add('dark');
    } else {
        htmlEl.classList.remove('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        htmlEl.classList.toggle('dark');
        if (htmlEl.classList.contains('dark')) {
            localStorage.theme = 'dark';
        } else {
            localStorage.theme = 'light';
        }
    });

    // --- 3. Scroll Progress & Navbar ---
    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        // Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';

        // Navbar Styling
        if (winScroll > 50) {
            navbar.classList.add('scrolled');
            navbar.classList.remove('py-4');
            navbar.classList.add('py-2');
        } else {
            navbar.classList.remove('scrolled');
            navbar.classList.add('py-4');
            navbar.classList.remove('py-2');
        }
    });

    // --- 4. Custom Cursor Glow ---
    const cursorGlow = document.getElementById('cursor-glow');
    document.addEventListener('mousemove', (e) => {
        if (cursorGlow) {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        }
    });

    // --- 5. Mobile Menu ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-menu-close');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
    });

    mobileClose.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
    });

    // Close mobile menu when clicking on links
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    });

    // Mobile theme toggle
    themeToggleMobile.addEventListener('click', () => {
        htmlEl.classList.toggle('dark');
        if (htmlEl.classList.contains('dark')) {
            localStorage.theme = 'dark';
        } else {
            localStorage.theme = 'light';
        }
    });

    // --- 6. Form Submission (Bootstrap Validation & Success Modal) ---
    const forms = document.querySelectorAll('.needs-validation');
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            event.preventDefault();
            if (!form.checkValidity()) {
                event.stopPropagation();
                form.classList.add('was-validated');
            } else {
                // Form is valid
                successModal.show();
                form.reset();
                form.classList.remove('was-validated');
            }
        }, false);
    });

    // --- 7. Number Counters ---
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const countUp = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const c = +counter.innerText;
            const increment = target / 100; // Adjust speed

            if (c < target) {
                counter.innerText = `${Math.ceil(c + increment)}`;
                setTimeout(countUp, 20);
            } else {
                counter.innerText = target;
            }
        });
    }

    // Trigger counters on scroll
    window.addEventListener('scroll', () => {
        const counterSection = document.getElementById('counter-section');
        if (counterSection) {
            const sectionPos = counterSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight;
            if (sectionPos < screenPos && !hasCounted) {
                countUp();
                hasCounted = true;
            }
        }
    });

    // --- 8. Initialize Libraries ---

    // AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Swiper Hero
    new Swiper('.hero-swiper', {
        loop: true,
        effect: 'fade',
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        speed: 1500
    });

    // Swiper Testimonials
    new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 4000,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });

    // Vanilla Tilt for medicine cards (Already initialized via data attributes if vanilla-tilt script loaded)
    // but we ensure it binds to dynamic elements.

    // GSAP Hero Text Animations
    gsap.from(".hero-text", {
        opacity: 0,
        y: 50,
        duration: 1.5,
        delay: 0.5,
        ease: "power4.out"
    });

    gsap.from(".hero-subtext", {
        opacity: 0,
        y: 30,
        duration: 1.5,
        delay: 0.8,
        ease: "power4.out"
    });

    gsap.from(".hero-buttons a", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 1.2,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Particles.js Setup
    if (window.particlesJS) {
        particlesJS('particles-js', {
            "particles": {
                "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#c4a484" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": true },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": true, "distance": 150, "color": "#c4a484", "opacity": 0.2, "width": 1 },
                "move": { "enable": true, "speed": 1, "direction": "none", "random": true, "straight": false, "out_mode": "out" }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" } },
                "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } } }
            },
            "retina_detect": true
        });
    }

    // --- 9. Three.js Setup (Floating Objects in Hero) ---
    initThreeJS();

});

function initThreeJS() {
    const container = document.getElementById('three-canvas');
    if (!container || typeof THREE === 'undefined') return;

    // Scene setup
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    // Create objects (abstract leaf shapes)
    const objects = [];
    const geometry = new THREE.ConeGeometry(1, 3, 4); // Simple cone representing abstract leaf

    // Colors matching theme
    const colors = [0x4ade80, 0xc4a484, 0xffd700];

    for (let i = 0; i < 20; i++) {
        const material = new THREE.MeshStandardMaterial({
            color: colors[Math.floor(Math.random() * colors.length)],
            roughness: 0.4,
            metalness: 0.1,
            transparent: true,
            opacity: 0.8
        });

        const mesh = new THREE.Mesh(geometry, material);

        // Random position
        mesh.position.x = (Math.random() - 0.5) * 60;
        mesh.position.y = (Math.random() - 0.5) * 40;
        mesh.position.z = (Math.random() - 0.5) * 20;

        // Random rotation
        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;

        // Random size
        const scale = Math.random() * 0.5 + 0.5;
        mesh.scale.set(scale, scale, scale);

        // Store animation speeds
        mesh.userData = {
            rotSpeedX: (Math.random() - 0.5) * 0.02,
            rotSpeedY: (Math.random() - 0.5) * 0.02,
            moveSpeedY: Math.random() * 0.02 + 0.01,
            initialY: mesh.position.y
        };

        scene.add(mesh);
        objects.push(mesh);
    }

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        objects.forEach(obj => {
            // Rotate
            obj.rotation.x += obj.userData.rotSpeedX;
            obj.rotation.y += obj.userData.rotSpeedY;

            // Float up slowly
            obj.position.y += obj.userData.moveSpeedY;

            // Reset position if it goes too high
            if (obj.position.y > 20) {
                obj.position.y = -20;
            }
        });

        renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
document.addEventListener("DOMContentLoaded", () => {
    // ... (aapka pehle se jo code hai, wo waisa hi rehne dein) ...

    // --- Web3Forms AJAX Integration ---
    const forms = [
        { id: 'appointmentForm', resultId: 'appointment-result' },
        { id: 'queryForm', resultId: 'query-result' }
    ];

    forms.forEach(formObj => {
        const form = document.getElementById(formObj.id);
        const result = document.getElementById(formObj.resultId);

        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                const formData = new FormData(form);
                const object = Object.fromEntries(formData);
                const json = JSON.stringify(object);
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;

                result.innerHTML = "Please wait...";
                result.classList.remove('hidden');
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending...';

                fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: json
                })
                    .then(async (response) => {
                        let json = await response.json();
                        if (response.status == 200) {
                            result.innerHTML = "Success! Message sent.";
                            form.reset();
                        } else {
                            result.innerHTML = "Error: " + json.message;
                        }
                    })
                    .catch(error => { result.innerHTML = "Something went wrong!"; })
                    .then(() => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnText;
                    });
            });
        }
    });
});

