// Dark mode toggle
const toggleButton = document.getElementById('theme-toggle');
toggleButton.addEventListener('click',()=>{
  document.body.classList.toggle('dark-mode');
  toggleButton.textContent = document.body.classList.contains('darkmode')?'':'';
});

// Contact form Validation
const form = document.getElementById('contact-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', function (e) {
  e.preventDefault() //To prevent page refresh

  const name = document.getElementById('name').value;

  const email = document.getElementById('email').value;

  if (name === ''|| email === '') {
    message.textContent = 'Please fill in this field';
    message.style.color = 'red'
  }else{
    message.textContent='Message sent successfully!';
    message.style.color = 'green';
    form.reset();
  }
});
