// DOM Elements
const employeeForm = document.getElementById('employeeForm');
const employeeList = document.getElementById('employeeList');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const employeeIdInput = document.getElementById('employeeId');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emptyMessage = document.getElementById('emptyMessage');

// Employee data array
let employees = JSON.parse(localStorage.getItem('employees')) || [];

// Initialize the application
function init() {
    renderEmployeeList();
    employeeForm.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', resetForm);
}

// Render the employee list
function renderEmployeeList() {
    // Clear the current list
    employeeList.innerHTML = '';
    
    // Show/hide empty message
    if (employees.length === 0) {
        emptyMessage.style.display = 'block';
    } else {
        emptyMessage.style.display = 'none';
        
        // Render each employee
        employees.forEach((employee, index) => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${employee.name}</td>
                <td>${employee.phone}</td>
                <td>
                    <button class="action-btn edit-btn" data-id="${index}">Edit</button>
                    <button class="action-btn delete-btn" data-id="${index}">Delete</button>
                </td>
            `;
            
            employeeList.appendChild(row);
        });
        
        // Add event listeners to buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', handleEdit);
        });
        
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', handleDelete);
        });
    }
}

// Handle form submission (add/edit employee)
function handleFormSubmit(e) {
    e.preventDefault();
    
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    
    if (name && phone) {
        const employeeId = employeeIdInput.value;
        
        if (employeeId === '') {
            // Add new employee
            const newEmployee = {
                name,
                phone
            };
            
            employees.push(newEmployee);
        } else {
            // Edit existing employee
            const index = parseInt(employeeId);
            employees[index] = {
                name,
                phone
            };
        }
        
        // Save to localStorage
        saveEmployees();
        
        // Reset form and update list
        resetForm();
        renderEmployeeList();
    }
}

// Handle edit button click
function handleEdit(e) {
    const index = e.target.getAttribute('data-id');
    const employee = employees[index];
    
    // Set form to edit mode
    formTitle.textContent = 'Edit Employee';
    submitBtn.textContent = 'Update Employee';
    cancelBtn.style.display = 'block';
    
    // Fill form with employee data
    employeeIdInput.value = index;
    nameInput.value = employee.name;
    phoneInput.value = employee.phone;
    
    // Scroll to form
    employeeForm.scrollIntoView({ behavior: 'smooth' });
}

// Handle delete button click
function handleDelete(e) {
    if (confirm('Are you sure you want to delete this employee?')) {
        const index = e.target.getAttribute('data-id');
        
        // Remove employee from array
        employees.splice(index, 1);
        
        // Save to localStorage and update list
        saveEmployees();
        renderEmployeeList();
    }
}

// Reset form to add mode
function resetForm() {
    formTitle.textContent = 'Add Employee';
    submitBtn.textContent = 'Add Employee';
    cancelBtn.style.display = 'none';
    employeeIdInput.value = '';
    employeeForm.reset();
}

// Save employees to localStorage
function saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(employees));
}

// Initialize the application
document.addEventListener('DOMContentLoaded', init);