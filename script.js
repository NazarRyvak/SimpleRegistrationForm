const form = document.getElementById('registrationForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        message.style.color = 'red';
        message.textContent = 'Passwords isn`t match!';
    } else {
        message.style.color = 'green';
        message.textContent = 'Registration is successful!';
        form.reset();
    }
});
