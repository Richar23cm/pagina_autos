// Inicializar AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Navbar scroll effect
$(window).scroll(function() {
    if ($(window).scrollTop() > 50) {
        $('.navbar').addClass('scrolled');
    } else {
        $('.navbar').removeClass('scrolled');
    }
});

// Smooth scroll para el scroll indicator
$('.scroll-indicator').click(function() {
    $('html, body').animate({
        scrollTop: $('#acerca').offset().top - 70
    }, 800);
});

// Smooth scroll para enlaces internos
$('a[href^="#"]').on('click', function(event) {
    var target = $(this.getAttribute('href'));
    if (target.length) {
        event.preventDefault();
        $('html, body').stop().animate({
            scrollTop: target.offset().top - 70
        }, 1000);
    }
});

// Animación de contadores (si hay alguno)
$('.counter').counterUp({
    delay: 10,
    time: 2000
});

// Efecto hover en tarjetas de modelos
$('.model-card').hover(
    function() {
        $(this).find('.model-badge').css('transform', 'scale(1.05)');
    },
    function() {
        $(this).find('.model-badge').css('transform', 'scale(1)');
    }
);

// Newsletter form submission
$('.newsletter-form').on('submit', function(e) {
    e.preventDefault();
    var email = $(this).find('input[type="email"]').val();
    if (email) {
        alert('¡Gracias por suscribirte! Recibirás nuestras novedades en ' + email);
        $(this).find('input[type="email"]').val('');
    } else {
        alert('Por favor ingresa un correo válido');
    }
});

// Inicializar tooltips
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// Animación al hacer scroll en elementos
$(window).scroll(function() {
    $('.model-card').each(function() {
        var elementTop = $(this).offset().top;
        var viewportBottom = $(window).scrollTop() + $(window).height();
        if (elementTop < viewportBottom - 100) {
            $(this).addClass('animate__animated animate__fadeInUp');
        }
    });
});

// Preloader (opcional)
$(window).on('load', function() {
    $('body').addClass('loaded');
});

// Efecto de escritura en el hero (opcional)
var text = "Bienvenidos a AUTOMOTRIZ DELAN";
var i = 0;
function typeWriter() {
    if (i < text.length) {
        // No implementado para no interferir con el HTML
        i++;
    }
}