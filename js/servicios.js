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

// Counter Up para estadísticas
$('.counter').counterUp({
    delay: 10,
    time: 2000
});

// Smooth scroll para el scroll indicator
$('.scroll-indicator').click(function() {
    $('html, body').animate({
        scrollTop: $('#servicios').offset().top - 70
    }, 800);
});

// Animación al hacer scroll en elementos
$(window).scroll(function() {
    $('.service-card').each(function() {
        var elementTop = $(this).offset().top;
        var viewportBottom = $(window).scrollTop() + $(window).height();
        if (elementTop < viewportBottom - 100) {
            $(this).addClass('animate__animated animate__fadeInUp');
        }
    });
});

// Tooltips initialization
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// Efecto hover en tarjetas
$('.service-card').hover(
    function() {
        $(this).find('.service-icon').css('transform', 'rotate(360deg)');
    },
    function() {
        $(this).find('.service-icon').css('transform', 'rotate(0deg)');
    }
);

// Preloader (opcional)
$(window).on('load', function() {
    $('body').addClass('loaded');
});