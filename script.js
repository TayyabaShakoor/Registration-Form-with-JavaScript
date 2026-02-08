// ===================================================================
// WEB ENGINEERING LAB 3 - FORM VALIDATION
// ===================================================================
// This script implements all 5 required tasks for the lab:
// 1. Real-Time Field Validation
// 2. Password Confirmation
// 3. Phone Number Regex Validation
// 4. Conditional Required Fields
// 5. Success Simulation with Timeout
// ===================================================================

// ====================== DOM ELEMENT REFERENCES ======================
const form = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');
const currentDateTime = document.getElementById('currentDateTime');
const bioRequired = document.getElementById('bioRequired');
const bioCondition = document.getElementById('bioCondition');
const charCount = document.getElementById('charCount');
const countdownElement = document.getElementById('countdown');

// Form inputs
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const ageSelect = document.getElementById('age');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const bioTextarea = document.getElementById('bio');
const interestsCheckboxes = document.querySelectorAll('input[name="interests"]');

// Error display elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const ageError = document.getElementById('ageError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const bioError = document.getElementById('bioError');
const interestsError = document.getElementById('interestsError');

// Password requirement indicators
const reqLength = document.getElementById('req-length');
const reqUppercase = document.getElementById('req-uppercase');
const reqLowercase = document.getElementById('req-lowercase');
const reqNumber = document.getElementById('req-number');
const strengthBar = document.querySelector('.strength-bar');
const strengthText = document.querySelector('.strength-text');

// ===================================================================
// TASK 1: REAL-TIME FIELD VALIDATION
// ===================================================================
// Description: Validates fields immediately when user leaves them
// ===================================================================

function validateName() {
    const name = nameInput.value.trim();
    
    if (name === '') {
        showError(nameInput, nameError, 'Name is required.');
        return false;
    } else if (name.length < 3) {
        showError(nameInput, nameError, 'Name must be at least 3 characters.');
        return false;
    } else {
        showSuccess(nameInput, nameError);
        return true;
    }
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        showError(emailInput, emailError, 'Email is required.');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(emailInput, emailError, 'Please enter a valid email address.');
        return false;
    } else {
        showSuccess(emailInput, emailError);
        return true;
    }
}

// Helper functions for showing errors/success
function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.add('invalid');
    input.classList.remove('valid');
}

function showSuccess(input, errorElement) {
    errorElement.textContent = '';
    input.classList.add('valid');
    input.classList.remove('invalid');
}

// Attach blur event listeners for real-time validation
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);

// ===================================================================
// TASK 2: PASSWORD CONFIRMATION VALIDATION
// ===================================================================
// Description: Validates password and confirmation match
// ===================================================================

function validatePassword() {
    const password = passwordInput.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
    
    // Update password requirements UI
    updatePasswordRequirements(password);
    
    if (password === '') {
        showError(passwordInput, passwordError, 'Password is required.');
        return false;
    } else if (!passwordRegex.test(password)) {
        showError(passwordInput, passwordError, 'Password does not meet requirements.');
        return false;
    } else {
        showSuccess(passwordInput, passwordError);
        return true;
    }
}

function validateConfirmPassword() {
    const confirmPassword = confirmPasswordInput.value;
    
    if (confirmPassword === '') {
        showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password.');
        return false;
    } else if (confirmPassword !== passwordInput.value) {
        showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match.');
        return false;
    } else {
        showSuccess(confirmPasswordInput, confirmPasswordError);
        return true;
    }
}

function updatePasswordRequirements(password) {
    // Check each requirement
    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    
    // Update requirement indicators
    updateRequirementUI(reqLength, hasLength);
    updateRequirementUI(reqUppercase, hasUppercase);
    updateRequirementUI(reqLowercase, hasLowercase);
    updateRequirementUI(reqNumber, hasNumber);
    
    // Update strength bar
    let strength = 0;
    if (hasLength) strength += 25;
    if (hasUppercase) strength += 25;
    if (hasLowercase) strength += 25;
    if (hasNumber) strength += 25;
    
    strengthBar.style.setProperty('--strength-width', `${strength}%`);
    strengthBar.style.background = `linear-gradient(90deg, #48bb78 ${strength}%, #e2e8f0 ${strength}%)`;
    
    // Update strength text
    if (strength === 100) {
        strengthText.textContent = 'Strong password ✓';
        strengthText.style.color = '#48bb78';
    } else if (strength >= 75) {
        strengthText.textContent = 'Good password';
        strengthText.style.color = '#38a169';
    } else if (strength >= 50) {
        strengthText.textContent = 'Fair password';
        strengthText.style.color = '#ed8936';
    } else if (strength >= 25) {
        strengthText.textContent = 'Weak password';
        strengthText.style.color = '#e53e3e';
    } else {
        strengthText.textContent = 'Enter password';
        strengthText.style.color = '#a0aec0';
    }
}

function updateRequirementUI(element, isMet) {
    if (isMet) {
        element.classList.add('requirement-met');
    } else {
        element.classList.remove('requirement-met');
    }
}

// Attach event listeners for password validation
passwordInput.addEventListener('input', function() {
    validatePassword();
    // Also validate confirmation if it has value
    if (confirmPasswordInput.value !== '') {
        validateConfirmPassword();
    }
});

passwordInput.addEventListener('blur', validatePassword);
confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

// ===================================================================
// TASK 3: PHONE NUMBER REGEX VALIDATION
// ===================================================================
// Description: Validates US phone number format using regex
// ===================================================================

function validatePhone() {
    const phone = phoneInput.value.trim();
    // Regex for multiple US phone formats
    const phoneRegex = /^(\(\d{3}\)|\d{3})[-.\s]?\d{3}[-.\s]?\d{4}$/;
    
    // Clean phone number for validation
    const cleanPhone = phone.replace(/[^\d]/g, '');
    
    if (phone === '') {
        showError(phoneInput, phoneError, 'Phone number is required.');
        return false;
    } else if (!phoneRegex.test(phone)) {
        showError(phoneInput, phoneError, 'Please enter a valid US phone number.');
        return false;
    } else if (cleanPhone.length !== 10) {
        showError(phoneInput, phoneError, 'Phone number must be 10 digits.');
        return false;
    } else {
        // Format phone number nicely
        formatPhoneNumber(phone);
        showSuccess(phoneInput, phoneError);
        return true;
    }
}

function formatPhoneNumber(phone) {
    const cleanPhone = phone.replace(/[^\d]/g, '');
    if (cleanPhone.length === 10) {
        const formatted = `(${cleanPhone.slice(0,3)}) ${cleanPhone.slice(3,6)}-${cleanPhone.slice(6)}`;
        phoneInput.value = formatted;
    }
}

phoneInput.addEventListener('blur', validatePhone);
phoneInput.addEventListener('input', function() {
    // Clear error while typing
    phoneError.textContent = '';
    phoneInput.classList.remove('invalid');
});

// ===================================================================
// TASK 4: CONDITIONAL REQUIRED FIELDS
// ===================================================================
// Description: Makes Bio field required only if age is "Over 50"
// ===================================================================

function validateAge() {
    if (ageSelect.value === '') {
        showError(ageSelect, ageError, 'Please select an age group.');
        return false;
    } else {
        showSuccess(ageSelect, ageError);
        
        // Update bio field requirement based on age
        updateBioRequirement();
        return true;
    }
}

function validateBio() {
    const bio = bioTextarea.value.trim();
    
    // Bio is required only if age is "Over 50"
    if (ageSelect.value === 'over50') {
        if (bio === '') {
            showError(bioTextarea, bioError, 'Bio is required for age group "Over 50".');
            return false;
        } else if (bio.length > 200) {
            showError(bioTextarea, bioError, 'Bio must be under 200 characters.');
            return false;
        } else {
            showSuccess(bioTextarea, bioError);
            return true;
        }
    } else {
        // Optional field, but check length if entered
        if (bio !== '' && bio.length > 200) {
            showError(bioTextarea, bioError, 'Bio must be under 200 characters.');
            return false;
        } else {
            bioError.textContent = '';
            bioTextarea.classList.remove('invalid');
            if (bio !== '') bioTextarea.classList.add('valid');
            return true;
        }
    }
}

function updateBioRequirement() {
    if (ageSelect.value === 'over50') {
        bioRequired.style.display = 'inline';
        bioCondition.style.display = 'inline';
        bioTextarea.setAttribute('required', 'true');
    } else {
        bioRequired.style.display = 'none';
        bioCondition.style.display = 'none';
        bioTextarea.removeAttribute('required');
    }
}

// Character counter for bio
bioTextarea.addEventListener('input', function() {
    const length = this.value.length;
    charCount.textContent = length;
    
    // Update character count color based on length
    if (length > 200) {
        charCount.style.color = '#e53e3e';
    } else if (length > 180) {
        charCount.style.color = '#ed8936';
    } else {
        charCount.style.color = '#718096';
    }
});

// Attach event listeners
ageSelect.addEventListener('change', function() {
    validateAge();
    // If bio has content, validate it
    if (bioTextarea.value.trim() !== '') {
        validateBio();
    }
});

ageSelect.addEventListener('blur', validateAge);
bioTextarea.addEventListener('blur', validateBio);

// ===================================================================
// INTERESTS VALIDATION
// ===================================================================

function validateInterests() {
    let checkedCount = 0;
    interestsCheckboxes.forEach(checkbox => {
        if (checkbox.checked) checkedCount++;
    });
    
    if (checkedCount === 0) {
        interestsError.textContent = 'Please select at least one interest.';
        return false;
    } else {
        interestsError.textContent = '';
        return true;
    }
}

// Attach change listeners to all checkboxes
interestsCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', validateInterests);
});

// ===================================================================
// TASK 5: SUCCESS SIMULATION
// ===================================================================
// Description: Simulates form submission with success message and timeout
// ===================================================================

function simulateSuccess() {
    // Show success message
    successMessage.style.display = 'block';
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Start countdown
    let countdown = 5;
    countdownElement.textContent = countdown;
    
    const countdownInterval = setInterval(() => {
        countdown--;
        countdownElement.textContent = countdown;
        
        if (countdown <= 0) {
            clearInterval(countdownInterval);
            resetForm();
        }
    }, 1000);
    
    // Also show alert as per requirements
    setTimeout(() => {
        alert('✅ Form submitted successfully! Thank you for registering.');
    }, 500);
}

function resetForm() {
    // Reset form
    form.reset();
    
    // Hide success message
    successMessage.style.display = 'none';
    
    // Clear all validation states
    document.querySelectorAll('.valid, .invalid').forEach(el => {
        el.classList.remove('valid', 'invalid');
    });
    
    // Clear all error messages
    document.querySelectorAll('.error').forEach(el => {
        el.textContent = '';
    });
    
    // Reset password requirements
    updatePasswordRequirements('');
    
    // Reset character counter
    charCount.textContent = '0';
    charCount.style.color = '#718096';
    
    // Reset bio requirement indicator
    bioRequired.style.display = 'none';
    bioCondition.style.display = 'none';
}

// ===================================================================
// FORM SUBMISSION HANDLER
// ===================================================================

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent actual form submission
    
    // Run all validations
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isAgeValid = validateAge();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isBioValid = validateBio();
    const isInterestsValid = validateInterests();
    
    // Check if all validations passed
    if (isNameValid && isEmailValid && isPhoneValid && isAgeValid && 
        isPasswordValid && isConfirmPasswordValid && isBioValid && isInterestsValid) {
        
        // Simulate success as per Task 5
        simulateSuccess();
    } else {
        // Find first error and scroll to it
        const firstError = document.querySelector('.invalid');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// Form reset handler
form.addEventListener('reset', function() {
    // Reset all validation states
    document.querySelectorAll('.valid, .invalid').forEach(el => {
        el.classList.remove('valid', 'invalid');
    });
    
    // Clear all error messages
    document.querySelectorAll('.error').forEach(el => {
        el.textContent = '';
    });
    
    // Hide success message
    successMessage.style.display = 'none';
    
    // Reset password requirements
    updatePasswordRequirements('');
    
    // Reset character counter
    charCount.textContent = '0';
    charCount.style.color = '#718096';
    
    // Reset bio requirement
    bioRequired.style.display = 'none';
    bioCondition.style.display = 'none';
});

// ===================================================================
// INITIALIZATION
// ===================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Display current date and time
    function updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        currentDateTime.textContent = now.toLocaleDateString('en-US', options);
    }
    
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // Initialize password requirements
    updatePasswordRequirements('');
});