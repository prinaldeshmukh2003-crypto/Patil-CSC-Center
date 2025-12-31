// =============================
// Patil-E-Services - form-validation.js
// Contact form validation
// =============================

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if(name === '' || email === '' || subject === '' || message === '') {
      formStatus.style.color = 'red';
      formStatus.textContent = 'Please fill in all fields.';
      return;
    }

    // Simple email pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)) {
      formStatus.style.color = 'red';
      formStatus.textContent = 'Please enter a valid email address.';
      return;
    }

    // If all validations pass
    formStatus.style.color = 'green';
    formStatus.textContent = 'Thank you! Your message has been sent.';

    // Reset form
    contactForm.reset();

    // Here you can add code to send the data to your backend via AJAX / API
  });
});
