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

// Animación para las filas de la tabla
$(document).ready(function() {
    $('.table tbody tr').each(function(index) {
        $(this).css('animation-delay', (index * 0.1) + 's');
    });
    
    // Efecto hover en la imagen
    $('.intro-image img').hover(
        function() {
            $(this).css('transform', 'scale(1.02)');
            $(this).css('transition', 'transform 0.3s ease');
        },
        function() {
            $(this).css('transform', 'scale(1)');
        }
    );
    
    // Animación de contadores (si hay)
    $('.stat-item h4').each(function() {
        var $this = $(this);
        var countTo = parseInt($this.text().replace(/[^0-9]/g, ''));
        if (countTo) {
            var count = 0;
            var updateCount = function() {
                if (count < countTo) {
                    count++;
                    $this.text(count + '+');
                    setTimeout(updateCount, 20);
                } else {
                    $this.text(countTo + '+');
                }
            };
            updateCount();
        }
    });
});

// Efecto de escritura en el título (opcional)
var text = "CONOCE NUESTRA HISTORIA";
var i = 0;

// Tooltips (si los usas)
$(function() {
    $('[data-toggle="tooltip"]').tooltip();
});

// Animación al hacer scroll en las tarjetas de valores
$(window).scroll(function() {
    $('.value-card').each(function() {
        var elementTop = $(this).offset().top;
        var viewportBottom = $(window).scrollTop() + $(window).height();
        if (elementTop < viewportBottom - 100) {
            $(this).addClass('animate__animated animate__fadeInUp');
        }
    });
});