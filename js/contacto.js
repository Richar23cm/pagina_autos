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
        scrollTop: $('.contact-section').offset().top - 70
    }, 800);
});

// Manejo del formulario de contacto
$(document).ready(function() {
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Validación básica
        var isValid = true;
        var requiredFields = ['nombres', 'apellidos', 'email', 'celular', 'dni', 'asunto', 'distrito'];
        
        requiredFields.forEach(function(field) {
            if (!$('#' + field).val()) {
                isValid = false;
                $('#' + field).css('border-color', '#e74c3c');
            } else {
                $('#' + field).css('border-color', '#eee');
            }
        });
        
        // Validar email
        var email = $('#email').val();
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email)) {
            isValid = false;
            $('#email').css('border-color', '#e74c3c');
            alert('Por favor ingresa un correo electrónico válido');
            return;
        }
        
        // Validar celular peruano (9 dígitos)
        var celular = $('#celular').val();
        var celularRegex = /^[9][0-9]{8}$/;
        if (celular && !celularRegex.test(celular)) {
            isValid = false;
            $('#celular').css('border-color', '#e74c3c');
            alert('Por favor ingresa un número de celular peruano válido (9 dígitos, empieza con 9)');
            return;
        }
        
        // Validar DNI peruano (8 dígitos)
        var dni = $('#dni').val();
        var dniRegex = /^[0-9]{8}$/;
        if (dni && !dniRegex.test(dni)) {
            isValid = false;
            $('#dni').css('border-color', '#e74c3c');
            alert('Por favor ingresa un DNI peruano válido (8 dígitos)');
            return;
        }
        
        if (isValid) {
            // Mostrar mensaje de éxito
            $('#successMessage').fadeIn(300);
            
            // Limpiar formulario
            $('#contactForm')[0].reset();
            
            // Ocultar mensaje después de 3 segundos
            setTimeout(function() {
                $('#successMessage').fadeOut(300);
            }, 3000);
            
            // Aquí puedes enviar los datos mediante AJAX si lo deseas
            // $.ajax({
            //     url: 'formulario.php',
            //     type: 'POST',
            //     data: $(this).serialize(),
            //     success: function(response) {
            //         console.log('Formulario enviado');
            //     }
            // });
        } else {
            alert('Por favor completa todos los campos requeridos correctamente');
        }
    });
    
    // Efecto de hover en los items de información
    $('.info-item').hover(
        function() {
            $(this).find('i').css('transform', 'scale(1.1)');
        },
        function() {
            $(this).find('i').css('transform', 'scale(1)');
        }
    );
    
    // Máscara para celular peruano
    $('#celular').on('input', function() {
        var value = $(this).val().replace(/\D/g, '');
        if (value.length > 9) {
            value = value.slice(0, 9);
        }
        // Formatear como 9XX XXX XXX
        if (value.length >= 4 && value.length <= 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        } else if (value.length >= 7) {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
        }
        $(this).val(value);
    });
    
    // Máscara para DNI peruano
    $('#dni').on('input', function() {
        var value = $(this).val().replace(/\D/g, '');
        if (value.length > 8) {
            value = value.slice(0, 8);
        }
        $(this).val(value);
    });
    
    // Efecto de escritura en el placeholder
    $('.form-control').on('focus', function() {
        $(this).css('border-color', '#e74c3c');
    });
    
    $('.form-control').on('blur', function() {
        if (!$(this).val()) {
            $(this).css('border-color', '#eee');
        }
    });
});