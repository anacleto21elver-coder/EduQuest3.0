
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

emailjs.init("YOUR_PUBLIC_KEY"); // Cambia por tu clave de EmailJS
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
    .then(() => alert('Mensaje enviado con éxito!'))
    .catch(err => alert('Error: ' + JSON.stringify(err)));
});
