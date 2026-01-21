// Efecto: Oculta el menú hamburguesa al hacer clic en un enlace del menú móvil

document.addEventListener('DOMContentLoaded', function() {
  var navLinks = document.querySelectorAll('.nav-link');
  var menuToggle = document.getElementById('menu-toggle');

  navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      if (menuToggle.checked) {
        menuToggle.checked = false;
      }
    });
  });
});
