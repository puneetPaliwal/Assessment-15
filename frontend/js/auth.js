const AUTH_URL = 'http://localhost:5000/api/auth';


// ==========================
// SHOW ALERT
// ==========================

function showAlert(message, type = 'success') {

    const alertBox = document.getElementById('alertBox');

    if (!alertBox) return;

    alertBox.innerHTML = `

        <div class="alert alert-${type} alert-dismissible fade show" role="alert">

            ${message}

            <button type="button"
                    class="btn-close"
                    data-bs-dismiss="alert">
            </button>

        </div>

    `;
}


// ==========================
// SIGNUP
// ==========================

const signupForm = document.getElementById('signupForm');

if (signupForm) {

    signupForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        const userData = {

            name: document.getElementById('name').value,

            email: document.getElementById('email').value,

            password: document.getElementById('password').value

        };

        try {

            const response = await fetch(`${AUTH_URL}/signup`, {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify(userData)

            });

            const data = await response.json();

            if (response.ok) {

                showAlert(data.message);

                signupForm.reset();

                setTimeout(() => {

                    window.location.href = 'login.html';

                }, 1000);

            } else {

                showAlert(data.message, 'danger');

            }

        } catch (error) {

            showAlert('Something went wrong', 'danger');

            console.log(error);

        }

    });

}


// ==========================
// LOGIN
// ==========================

const loginForm = document.getElementById('loginForm');

if (loginForm) {

    loginForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        const loginData = {

            email: document.getElementById('email').value,

            password: document.getElementById('password').value

        };

        try {

            const response = await fetch(`${AUTH_URL}/login`, {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify(loginData)

            });

            const data = await response.json();

            if (response.ok) {

                // Save JWT Token
                localStorage.setItem('token', data.token);

                showAlert(data.message);

                setTimeout(() => {

                    window.location.href = 'index.html';

                }, 1000);

            } else {

                showAlert(data.message, 'danger');

            }

        } catch (error) {

            showAlert('Something went wrong', 'danger');

            console.log(error);

        }

    });

}