// Check if user is logged in (using localStorage)
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
let userData = JSON.parse(localStorage.getItem('userData')) || {};

// DOM Elements
const authLink = document.getElementById('authLink');
const authText = document.getElementById('authText');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLogin = document.getElementById('closeLogin');
const closeSignup = document.getElementById('closeSignup');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Profile display elements
const displayName = document.getElementById('displayName');
const displayEmail = document.getElementById('displayEmail');
const displayPhone = document.getElementById('displayPhone');
const displayDob = document.getElementById('displayDob');
const displayGender = document.getElementById('displayGender');
const displayAddress = document.getElementById('displayAddress');

// Edit form elements
const editBtn = document.getElementById('editBtn');
const profileContent = document.getElementById('profileContent');
const editForm = document.getElementById('editForm');
const editName = document.getElementById('editName');
const editEmail = document.getElementById('editEmail');
const editPhone = document.getElementById('editPhone');
const editDob = document.getElementById('editDob');
const editGender = document.getElementById('editGender');
const editAddress = document.getElementById('editAddress');
const cancelEdit = document.getElementById('cancelEdit');

// Update profile display
function updateProfileDisplay() {
    if (isLoggedIn && userData.name) {
        displayName.textContent = userData.name;
        displayEmail.textContent = userData.email;
        displayPhone.textContent = userData.phone || 'Not provided';
        displayDob.textContent = userData.dob || 'Not provided';
        displayGender.textContent = userData.gender || 'Not provided';
        displayAddress.textContent = userData.address || 'Not provided';
    } else {
        displayName.textContent = 'Guest User';
        displayEmail.textContent = 'Not logged in';
        displayPhone.textContent = 'Not available';
        displayDob.textContent = 'Not provided';
        displayGender.textContent = 'Not provided';
        displayAddress.textContent = 'Not provided';
    }
}

// Update UI based on login status
function updateAuthUI() {
    const authIcon = document.querySelector('.auth-icon');
    if (isLoggedIn) {
        authText.textContent = 'Logout';
        authLink.classList.remove('login');
        authLink.classList.add('logout');
        if (authIcon) authIcon.style.display = 'none';
    } else {
        authText.textContent = 'Login';
        authLink.classList.remove('logout');
        authLink.classList.add('login');
        if (authIcon) authIcon.style.display = 'none';
    }
    updateProfileDisplay();
}

// Initialize UI
updateAuthUI();

// Pin code lookup functionality
const signupPincode = document.getElementById('signupPincode');
const signupCity = document.getElementById('signupCity');
const signupState = document.getElementById('signupState');

if (signupPincode) {
    signupPincode.addEventListener('input', async (e) => {
        const pincode = e.target.value;
        if (pincode.length === 6) {
            try {
                const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
                const data = await response.json();
                if (data[0].Status === 'Success') {
                    const postOffice = data[0].PostOffice[0];
                    signupCity.value = postOffice.District;
                    signupState.value = postOffice.State;
                } else {
                    signupCity.value = '';
                    signupState.value = '';
                    alert('Invalid pin code');
                }
            } catch (error) {
                console.error('Error fetching pin code data:', error);
            }
        }
    });
}

// Edit button click handler
editBtn.addEventListener('click', () => {
    if (!isLoggedIn) {
        alert('Please login to edit your profile.');
        loginModal.classList.add('active');
        return;
    }
    
    // Populate edit form with current data
    editName.value = userData.name || '';
    editEmail.value = userData.email || '';
    editPhone.value = userData.phone || '';
    editDob.value = userData.dob || '';
    editGender.value = userData.gender || '';
    editAddress.value = userData.address || '';
    
    // Toggle display
    profileContent.style.display = 'none';
    editForm.style.display = 'flex';
    editBtn.textContent = 'Editing...';
    editBtn.disabled = true;
});

// Cancel edit
cancelEdit.addEventListener('click', () => {
    profileContent.style.display = 'block';
    editForm.style.display = 'none';
    editBtn.textContent = 'Edit';
    editBtn.disabled = false;
});

// Save edited profile
editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Update user data
    userData.name = editName.value;
    userData.email = editEmail.value;
    userData.phone = editPhone.value;
    userData.dob = editDob.value;
    userData.gender = editGender.value;
    userData.address = editAddress.value;
    
    // Save to localStorage
    localStorage.setItem('userData', JSON.stringify(userData));
    
    // Update display
    updateProfileDisplay();
    
    // Toggle back to display mode
    profileContent.style.display = 'block';
    editForm.style.display = 'none';
    editBtn.textContent = 'Edit';
    editBtn.disabled = false;
    
    alert('Profile updated successfully!');
});

// Auth link click handler
authLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (isLoggedIn) {
        // Logout
        isLoggedIn = false;
        userData = {};
        localStorage.setItem('isLoggedIn', 'false');
        localStorage.removeItem('userData');
        updateAuthUI();
        alert('You have been logged out successfully.');
    } else {
        // Show login modal
        loginModal.classList.add('active');
    }
});

// Close modals
closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

closeSignup.addEventListener('click', () => {
    signupModal.classList.remove('active');
});

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
    if (e.target === signupModal) {
        signupModal.classList.remove('active');
    }
});

// Switch between login and signup
showSignup.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    signupModal.classList.add('active');
});

showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.classList.remove('active');
    loginModal.classList.add('active');
});

// Handle login form submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Get stored user data
    const storedData = JSON.parse(localStorage.getItem('userData'));
    
    if (storedData && storedData.email === email && storedData.password === password) {
        // Login with stored data
        userData = storedData;
        isLoggedIn = true;
        localStorage.setItem('isLoggedIn', 'true');
        updateAuthUI();
        loginModal.classList.remove('active');
        loginForm.reset();
        alert('Login successful! Welcome back.');
    } else {
        alert('Invalid email or password. Please try again or sign up.');
    }
});

// Handle signup form submission
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const firstName = document.getElementById('signupFirstName').value;
    const lastName = document.getElementById('signupLastName').value;
    userData = {
        name: `${firstName} ${lastName}`,
        firstName: firstName,
        lastName: lastName,
        email: document.getElementById('signupEmail').value,
        phone: document.getElementById('signupPhone').value,
        dob: document.getElementById('signupDob').value,
        gender: document.getElementById('signupGender').value,
        pincode: document.getElementById('signupPincode').value,
        city: document.getElementById('signupCity').value,
        state: document.getElementById('signupState').value,
        address: document.getElementById('signupAddress').value,
        password: document.getElementById('signupPassword').value
    };
    
    // Save user data
    isLoggedIn = true;
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userData', JSON.stringify(userData));
    updateAuthUI();
    signupModal.classList.remove('active');
    signupForm.reset();
    alert('Account created successfully! Welcome to Aushvera.');
});
