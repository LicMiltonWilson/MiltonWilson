// Protección contra copia de texto e imágenes
(function() {
    // Bloquear selección de texto
    document.onselectstart = function(e) {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            return false;
        }
    };

    // Bloquear clic derecho
    document.oncontextmenu = function(e) {
        var target = e.target;
        if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            return false;
        }
    };

    // Bloquear teclas de copia (Ctrl+C, Ctrl+U, Ctrl+S, Ctrl+P, F12)
    document.onkeydown = function(e) {
        if (e.ctrlKey || e.keyCode === 123 || e.key === 'F12') {
            if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's' || e.key === 'p')) {
                e.preventDefault();
                return false;
            }
            if (e.keyCode === 123 || e.key === 'F12') {
                e.preventDefault();
                return false;
            }
        }
    };

    // Proteger imágenes
    var images = document.getElementsByTagName('img');
    for (var i = 0; i < images.length; i++) {
        images[i].oncontextmenu = function(e) {
            e.preventDefault();
            return false;
        };
        images[i].ondragstart = function(e) {
            e.preventDefault();
            return false;
        };
    }

    // Prevenir drag & drop
    document.ondragstart = function(e) {
        e.preventDefault();
        return false;
    };

    // Proteger contra devtools
    var devtoolsOpened = false;
    document.addEventListener('devtoolsopened', function() {
        devtoolsOpened = true;
    });

    setInterval(function() {
        if (window.devtools.isOpen) {
            document.body.style.display = 'none';
        }
    }, 1000);

    console.log = function() {};
    console.warn = function() {};
    console.error = function() {};
})();