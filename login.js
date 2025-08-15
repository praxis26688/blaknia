const form = document.getElementById('loginForm');
    const errorMsg = document.getElementById('error-msg');

    form.addEventListener('submit', function(e) {
      e.preventDefault(); // Prevent default form submission

      const username = form.username.value.trim();
      const password = form.password.value.trim();

      if (username === '' || password === '') {
        errorMsg.textContent = 'Please fill in both username and password.';
        return;
      }

      // Clear error message
      errorMsg.textContent = '';

      // Redirect to home page (change 'index.html' if your home page is different)
      window.location.href = 'home.html';
    });