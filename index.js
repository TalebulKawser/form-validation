const form = document.getElementById("signupForm");
const nameInp = document.getElementById("name");
const nameErr = document.getElementById("nameError");
const mailInp = document.getElementById("email");
const mailErr = document.getElementById("mailError");
const passInp = document.getElementById("password");
const passErr = document.getElementById("passError");
const confirmInp = document.getElementById("confirm");
const confirmErr = document.getElementById("confirmError");
const result = document.getElementById("result");


function showError(el, messsage) {
  el.innerHTML = messsage;
}

function clearError(el) {
  el.innerHTML = "";
}

function validateName() {
  let value = nameInp.value.trim();
  if(value.length < 2){
    showError(nameErr, "Name must be at least 2 characters long.");
    return false;
  }
  clearError(nameErr);
  return true;
}

function validateMail() {
  let value = mailInp.value.trim();
  if(!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
    showError(mailErr, "Enter a valid email address.");
    return false;
  }
  clearError(mailErr);
  return true;
}

function validatePassword() {
  let value = passInp.value;
  if(value.length < 8) {
    showError(passErr, "Pasword must be at least 8 characters.");
    return false;
  }
  clearError(passErr);
  return true;
}

function validateConfirm() {
  let pass = passInp.value;
  let confirm = confirmInp.value;
  if(confirm === "") {
    showError(confirmErr, "Please confirm your password");
    return false;
  }
  if(confirm !== pass){
    showError(confirmErr, "Passwords do not match");
    return false;
  }
  clearError(confirmErr);
  return true;
}


function validateForm(){
  let okName = validateName();
  let okMail = validateMail();
  let okPass = validatePassword();
  let okConfirm = validateConfirm();
  return okName && okMail && okPass && okConfirm;
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  result.innerHTML = "";

  if(validateForm()) {
    result.innerHTML = "Form is valid!";
    result.className = "ok";
  } else {
    result.innerHTML = "Please correct the errors.";
    result.className = "error";
  }
})