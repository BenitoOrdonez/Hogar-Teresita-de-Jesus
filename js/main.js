document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA 1: MODAL / LIGHTBOX DE IMÁGENES ---
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("imgFull");
    const captionText = document.getElementById("caption");
    const closeModal = document.querySelector(".close-modal");
    const images = document.querySelectorAll('.clickable-img');

    images.forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = "block";
            modalImg.src = this.src;
            captionText.innerHTML = this.alt;
            document.body.style.overflow = 'hidden'; // Detiene el scroll de fondo
        });
    });

    const closeAction = () => {
        modal.style.display = "none";
        document.body.style.overflow = 'auto'; // Restaura el scroll
    };

    closeModal.onclick = closeAction;
    modal.onclick = (e) => { if (e.target === modal) closeAction(); };
    document.addEventListener('keydown', (e) => { if (e.key === "Escape") closeAction(); });


    // --- LÓGICA 2: MENÚ DE HAMBURGUESA RESPONSIVE ---
    const menuToggle = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');

    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
    });

    // Cerrar el menú automáticamente al hacer click en una sección
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
        });
    });


    // --- LÓGICA 3: BOTÓN VOLVER ARRIBA ---
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Muestra el botón si el usuario baja más de 400 píxeles
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    // --- LÓGICA 4: SCROLL SUAVE PARA NAVEGACIÓN ---
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});