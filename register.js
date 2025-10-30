document.getElementById('registerForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');
    
    if (email && password) {
        // Here you would normally send the data to your server
        console.log('Email:', email);
        console.log('Password:', password);
        message.textContent = 'Registration successful!';
        message.style.color = 'green';
    } else {
        message.textContent = 'Please fill out all fields.';
        message.style.color = 'red';
    }
});
