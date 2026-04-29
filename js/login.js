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
        scrollTop: $('.login-section').offset().top - 70
    }, 800);
});

// Toggle password visibility
$('#togglePassword').click(function() {
    const passwordInput = $('#password');
    const icon = $(this).find('i');
    
    if (passwordInput.attr('type') === 'password') {
        passwordInput.attr('type', 'text');
        icon.removeClass('fa-eye').addClass('fa-eye-slash');
    } else {
        passwordInput.attr('type', 'password');
        icon.removeClass('fa-eye-slash').addClass('fa-eye');
    }
});

// Manejo del formulario de login
$(document).ready(function() {
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        
        // Validación básica
        var isValid = true;
        var email = $('#email').val();
        var password = $('#password').val();
        
        // Validar email
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            isValid = false;
            $('#email').css('border-color', '#e74c3c');
            showNotification('Por favor ingresa un correo electrónico válido', 'error');
            return;
        } else {
            $('#email').css('border-color', '#eee');
        }
        
        // Validar contraseña
        if (!password || password.length < 4) {
            isValid = false;
            $('#password').css('border-color', '#e74c3c');
            showNotification('La contraseña debe tener al menos 4 caracteres', 'error');
            return;
        } else {
            $('#password').css('border-color', '#eee');
        }
        
        if (isValid) {
            // Mostrar mensaje de carga
            showNotification('Iniciando sesión...', 'info');
            
            // Simular login (aquí iría la llamada AJAX real)
            setTimeout(function() {
                showNotification('¡Bienvenido de vuelta! Redirigiendo...', 'success');
                
                // Redirigir al dashboard o página principal
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 1500);
            }, 1500);
        }
    });
    
    // Recordar email (si hay datos guardados)
    if (localStorage.getItem('rememberedEmail')) {
        $('#email').val(localStorage.getItem('rememberedEmail'));
        $('#remember').prop('checked', true);
    }
    
    // Guardar email si "Recordarme" está activado
    $('#remember').change(function() {
        if ($(this).is(':checked')) {
            localStorage.setItem('rememberedEmail', $('#email').val());
        } else {
            localStorage.removeItem('rememberedEmail');
        }
    });
    
    // Efecto de hover en los botones sociales
    $('.social-btn').hover(
        function() {
            $(this).css('transform', 'translateY(-3px)');
        },
        function() {
            $(this).css('transform', 'translateY(0)');
        }
    );
});

// Función para mostrar notificaciones
function showNotification(message, type) {
    // Crear elemento de notificación
    var notification = $('<div class="notification"></div>');
    notification.addClass('notification-' + type);
    notification.html('<i class="fas ' + getIcon(type) + '"></i> ' + message);
    notification.css({
        position: 'fixed',
        top: '100px',
        right: '20px',
        zIndex: '9999',
        padding: '15px 25px',
        borderRadius: '10px',
        fontWeight: '500',
        boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
        animation: 'slideInRight 0.3s ease'
    });
    
    // Colores según tipo
    if (type === 'success') {
        notification.css('background', '#27ae60');
        notification.css('color', 'white');
    } else if (type === 'error') {
        notification.css('background', '#e74c3c');
        notification.css('color', 'white');
    } else if (type === 'info') {
        notification.css('background', '#3498db');
        notification.css('color', 'white');
    }
    
    $('body').append(notification);
    
    // Remover después de 3 segundos
    setTimeout(function() {
        notification.fadeOut(300, function() {
            $(this).remove();
        });
    }, 3000);
}

function getIcon(type) {
    if (type === 'success') return 'fa-check-circle';
    if (type === 'error') return 'fa-exclamation-circle';
    return 'fa-info-circle';
}

// Agregar estilos de animación
$('<style>')
    .prop('type', 'text/css')
    .html(`
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `)
    .appendTo('head');