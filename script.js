(function(){
  const nav = document.querySelector('.navbar-orlay');
  const setNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 16);
  setNav();
  window.addEventListener('scroll', setNav, {passive:true});

  document.querySelectorAll('.navbar .nav-link, .navbar .btn').forEach(link => {
    link.addEventListener('click', () => {
      const menu = document.querySelector('#mainNav');
      if (menu && menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });

  const form = document.querySelector('#demoForm');
  const success = document.querySelector('#formSuccess');
  if(form){
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add('was-validated');
      if(!form.checkValidity()) return;
      success.classList.add('show');
      form.reset();
      form.classList.remove('was-validated');
    });
  }
})();
