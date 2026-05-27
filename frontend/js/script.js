const API_URL = 'http://localhost:5000/api/students';

const token = localStorage.getItem('token');

if (!token) {
    window.location = 'login.html';
}


function authHeaders() {

    return {

        'Content-Type': 'application/json',

        'Authorization': token

    };
}


// Load Students
async function loadStudents(search = '') {

    const tableBody = document.getElementById('studentTableBody');

    if (!tableBody) return;

    const response = await fetch(`${API_URL}?search=${search}`, {

        headers: authHeaders()

    });

    const students = await response.json();

    tableBody.innerHTML = '';

    students.forEach(student => {

        tableBody.innerHTML += `

            <tr>

                <td>${student.name}</td>

                <td>${student.rollno}</td>

                <td>${student.course}</td>

                <td>${student.age}</td>

                <td>${student.email}</td>

                <td>${student.city}</td>

                <td>

                    <div class="action-btns">

                        <a href="edit.html?id=${student._id}" class="btn btn-warning btn-sm">
                            Edit
                        </a>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteStudent('${student._id}')">
                            Delete
                        </button>

                    </div>

                </td>

            </tr>

        `;
    });
}


// Add Student
const studentForm = document.getElementById('studentForm');

if (studentForm) {

    studentForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        const studentData = {

            name: document.getElementById('name').value,

            rollno: document.getElementById('rollno').value,

            course: document.getElementById('course').value,

            age: document.getElementById('age').value,

            email: document.getElementById('email').value,

            city: document.getElementById('city').value

        };

        try {

            const response = await fetch(`${API_URL}/add`, {

                method: 'POST',

                headers: authHeaders(),

                body: JSON.stringify(studentData)

            });

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                // Redirect to listing page
                window.location.href = 'index.html';

            } else {

                alert(data.error);

            }

        } catch (error) {

            console.log(error);

        }

    });

}


// Delete Student
async function deleteStudent(id) {

    const response = await fetch(`${API_URL}/delete/${id}`, {

        method: 'DELETE',

        headers: authHeaders()

    });

    const data = await response.json();

    alert(data.message);

    loadStudents();
}


// Load Single Student
async function loadSingleStudent() {

    const editForm = document.getElementById('editForm');

    if (!editForm) return;

    const params = new URLSearchParams(window.location.search);

    const id = params.get('id');

    const response = await fetch(`${API_URL}/${id}`, {

        headers: authHeaders()

    });

    const student = await response.json();

    document.getElementById('name').value = student.name;
    document.getElementById('rollno').value = student.rollno;
    document.getElementById('course').value = student.course;
    document.getElementById('age').value = student.age;
    document.getElementById('email').value = student.email;
    document.getElementById('city').value = student.city;
}


// Update Student
const editForm = document.getElementById('editForm');

if (editForm) {

    loadSingleStudent();

    editForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        const params = new URLSearchParams(window.location.search);

        const id = params.get('id');

        const updatedData = {

            name: document.getElementById('name').value,

            rollno: document.getElementById('rollno').value,

            course: document.getElementById('course').value,

            age: document.getElementById('age').value,

            email: document.getElementById('email').value,

            city: document.getElementById('city').value

        };

        try {

            const response = await fetch(`${API_URL}/update/${id}`, {

                method: 'PUT',

                headers: authHeaders(),

                body: JSON.stringify(updatedData)

            });

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                // Redirect to listing page
                window.location.href = 'index.html';

            } else {

                alert(data.error);

            }

        } catch (error) {

            console.log(error);

        }

    });

}


// Search
const searchInput = document.getElementById('searchInput');

if (searchInput) {

    searchInput.addEventListener('keyup', () => {

        loadStudents(searchInput.value);

    });
}


// Logout
function logout() {

    localStorage.removeItem('token');

    window.location = 'login.html';
}


loadStudents();