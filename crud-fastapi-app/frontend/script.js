const API = "http://127.0.0.1:8000";

async function registerUser() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch(`${API}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
    });

    const data = await response.json();

    alert(data.message);

    if(response.ok){
        window.location.href = "login.html";
    }
}

async function loginUser() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch(`${API}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    const data = await response.json();

    if(response.ok){
        alert("Login successful");
        window.location.href = "home.html";
    }
    else{
        alert(data.detail);
    }
}

async function loadUsers() {

    const response = await fetch(`${API}/users`);

    const users = await response.json();

    const table = document.getElementById("userTable");

    if(!table) return;

    table.innerHTML = "";

    users.forEach(user => {

        table.innerHTML += `
            <tr class="border-b">

                <td class="p-3">${user.id}</td>

                <td class="p-3">
                    <input
                        value="${user.name}"
                        id="name-${user.id}"
                        class="border p-1 rounded"
                    >
                </td>

                <td class="p-3">
                    <input
                        value="${user.email}"
                        id="email-${user.id}"
                        class="border p-1 rounded"
                    >
                </td>

                <td class="p-3 flex gap-2">

                    <button
                        onclick="updateUser(${user.id})"
                        class="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                        Edit
                    </button>

                    <button
                        onclick="deleteUser(${user.id})"
                        class="bg-red-500 text-white px-3 py-1 rounded"
                    >
                        Delete
                    </button>

                </td>

            </tr>
        `;
    });
}

async function updateUser(id) {

    const name = document.getElementById(`name-${id}`).value;
    const email = document.getElementById(`email-${id}`).value;

    const password = prompt("Enter password:");

    const response = await fetch(`${API}/users/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email,
            password
        })
    });

    const data = await response.json();

    alert(data.message);
}

async function deleteUser(id) {

    const response = await fetch(`${API}/users/${id}`, {
        method: "DELETE"
    });

    const data = await response.json();

    alert(data.message);

    loadUsers();
}

loadUsers();
