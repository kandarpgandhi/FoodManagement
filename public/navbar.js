fetch('/navbar.html')
    .then(res => res.text())
    .then(data => {
        document.getElementById('navbar').innerHTML = data;
        updateNavbar();
    });

function updateNavbar() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    const navRight = document.getElementById('navRight');


    if (token && user) {
        navRight.innerHTML = `
            <span class="welcome">Welcome, ${user.name}</span>
            ${user.role === 'donor' ? '<a href="/donate" class="nav-link">Donate</a>' : ''}
            <a href="/profile" class="nav-link">Profile</a>
            <a href="#" class="nav-link" id="logoutBtn">Logout</a>
        `;

        document.getElementById('logoutBtn').addEventListener('click', logout);
    }


    else {
        navRight.innerHTML = `
            <input type="text" placeholder="Search..." class="search-box">
            <a href="/" class="nav-link">Home</a>
            <a href="/signup" class="nav-link">Sign Up</a>
            <a href="/login" class="nav-link">Login</a>
        `;
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
}
