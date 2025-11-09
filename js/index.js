const form = document.getElementById('form');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const submitBtn = document.getElementById('submitBtn');
const userTableBody = document.getElementById('userTableBody');

let editIndex = -1; 

let users = JSON.parse(localStorage.getItem('users')) || [];

function renderTable() {
    userTableBody.innerHTML = ''; 

    users.forEach((user, index) => {
        const row = userTableBody.insertRow(); 

        const firstNameCell = row.insertCell();
        firstNameCell.textContent = user.firstName;

        const lastNameCell = row.insertCell();
        lastNameCell.textContent = user.lastName;

        const actionCell = row.insertCell();

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit user';
        editButton.classList.add('btn', 'btn-sm', 'btn-primary', 'me-2');
        editButton.onclick = () => editUser(index); 

        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove user';
        removeButton.classList.add('btn', 'btn-sm', 'btn-danger');
        removeButton.onclick = () => removeUser(index); 
        
        actionCell.appendChild(editButton);
        actionCell.appendChild(removeButton);
    });
}

form.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const newFirstName = firstNameInput.value.trim();
    const newLastName = lastNameInput.value.trim();

    if (!newFirstName || !newLastName) {
        alert('الرجاء إدخال الاسم الأول والأخير.');
        return;
    }

    if (editIndex === -1) {
        users.push({ firstName: newFirstName, lastName: newLastName });
    } else {
        users[editIndex].firstName = newFirstName;
        users[editIndex].lastName = newLastName;
        
        submitBtn.textContent = 'Add User';
        editIndex = -1; 
    }

    localStorage.setItem('users', JSON.stringify(users));
    
    firstNameInput.value = '';
    lastNameInput.value = '';

    renderTable(); 
});

function editUser(index) {
    editIndex = index; 

    firstNameInput.value = users[index].firstName;
    lastNameInput.value = users[index].lastName;

    submitBtn.textContent = 'Save Edit';

    firstNameInput.focus();
}

function removeUser(index) {
    if (confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
        users.splice(index, 1); 

        localStorage.setItem('users', JSON.stringify(users)); 

        renderTable(); 
        
        if (editIndex === index) {
            submitBtn.textContent = 'Add User';
            firstNameInput.value = '';
            lastNameInput.value = '';
            editIndex = -1;
        }
    }
}

renderTable();