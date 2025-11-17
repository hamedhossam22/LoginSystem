// =========================
//      المتغيرات الأساسية
// =========================
var userNameInput = document.getElementById('name');
var userEmailInput = document.getElementById('email');
var userPasswordInput = document.getElementById('pass');
var alertName = document.getElementById('alertName');
var alertEmail = document.getElementById('alertEmail');
var alertPass = document.getElementById('alertPass');
var signupBtn = document.getElementById('signupBtn');
var inputsSignUp = Array.from(document.getElementsByClassName('sign-up'));
var alertSignup = document.getElementById('alertSignup');

var searchEmail = document.getElementById('searchEmail');
var searchPass = document.getElementById('searchPass');
var inputsLogin = Array.from(document.getElementsByClassName('sign-in'));
var loginBtn = document.getElementById('loginBtn');
var alertSignin = document.getElementById('alertSignin');

var welcomeSignal = document.getElementById('welcomeSignal');
var logoutBtn = document.getElementById('logOut');

var username = localStorage.getItem('loginList');

// =========================
//  التحقق من LocalStorage
// =========================
var users = JSON.parse(localStorage.getItem('usersList')) || [];

// =========================
//  Event Listeners للتسجيل
// =========================
if(userNameInput) userNameInput.addEventListener('input', validUserName);
if(userEmailInput) userEmailInput.addEventListener('input', validUserEmail);
if(userPasswordInput) userPasswordInput.addEventListener('input', validUserPass);
if(signupBtn) signupBtn.addEventListener('click', signUp);

// =========================
//  Sign Up Function
// =========================
function signUp(){
    if(!isEmailExist() && !isInputEmpty() && validUserName() && validUserEmail() && validUserPass())
    {
        addUser();
        alertSignup.innerHTML = 'Successfully Registered';
        alertSignup.classList.replace('d-none','d-block');
        alertSignup.classList.add('text-success');
        alertSignup.classList.remove('text-danger');
        resetFormSignUp();
    }
    else if (isEmailExist())
    {
        alertSignup.innerHTML = 'This email already exists. Try another entry';
        alertSignup.classList.replace('d-none','d-block');
        alertSignup.classList.add('text-danger');
        alertSignup.classList.remove('text-success');
        resetFormSignUp();
    }
    else if (isInputEmpty())
    {
        alertSignup.innerHTML = 'All fields are important. Fill them correctly';
        alertSignup.classList.replace('d-none','d-block');
        alertSignup.classList.add('text-danger');
        alertSignup.classList.remove('text-success');
        resetFormSignUp();
    }
    else
    {
        alertSignup.innerHTML = 'There are invalid fields. Fill them correctly';
        alertSignup.classList.replace('d-none','d-block');
        alertSignup.classList.add('text-danger');
        alertSignup.classList.remove('text-success');
        resetFormSignUp();
    }
}

// =========================
//  إضافة مستخدم جديد
// =========================
function addUser(){
    var user = {
        name: userNameInput.value,
        email: userEmailInput.value,
        password: userPasswordInput.value,
    }
    users.push(user);
    localStorage.setItem('usersList', JSON.stringify(users));
}

// =========================
//  إعادة تعيين فورم التسجيل
// =========================
function resetFormSignUp(){
    inputsSignUp.forEach(input => {
        input.value = '';
        input.classList.remove('is-valid', 'is-invalid');
    });
}

// =========================
//  تحقق من وجود الايميل مسبقًا
// =========================
function isEmailExist(){
    return users.some(user => user.email === userEmailInput.value);
}

// =========================
//  تحقق من خانات فارغة
// =========================
function isInputEmpty(){
    return inputsSignUp.some(input => input.value.trim() === '');
}

// =========================
//  التحقق من صحة البيانات
// =========================
function validUserName(){
    var regexName = /^[A-Z][a-z- ]{2,15}$/;
    if(regexName.test(userNameInput.value)){
        userNameInput.classList.add('is-valid');
        userNameInput.classList.remove('is-invalid');
        alertName.classList.add('d-none');
        return true;
    } else {
        userNameInput.classList.add('is-invalid');
        userNameInput.classList.remove('is-valid');
        alertName.classList.remove('d-none');
        return false;
    }
}

function validUserEmail(){
    let regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(regexEmail.test(userEmailInput.value)){
        userEmailInput.classList.add('is-valid');
        userEmailInput.classList.remove('is-invalid');
        alertEmail.classList.add('d-none');
        return true;
    } else {
        userEmailInput.classList.add('is-invalid');
        userEmailInput.classList.remove('is-valid');
        alertEmail.classList.remove('d-none');
        return false;
    }
}

function validUserPass(){
    var regexPass = /^[a-zA-Z0-9_]{4,15}$/;
    if(regexPass.test(userPasswordInput.value)){
        userPasswordInput.classList.add('is-valid');
        userPasswordInput.classList.remove('is-invalid');
        alertPass.classList.add('d-none');
        return true;
    } else {
        userPasswordInput.classList.add('is-invalid');
        userPasswordInput.classList.remove('is-valid');
        alertPass.classList.remove('d-none');
        return false;
    }
}

// =========================
//  إعادة تعيين فورم تسجيل الدخول
// =========================
function resetFormLogin(){
    inputsLogin.forEach(input => input.value = '');
}

// =========================
//  تسجيل الدخول
// =========================
if(loginBtn) loginBtn.addEventListener('click', logIn);

function logIn() {
    var email = searchEmail.value.trim();
    var password = searchPass.value.trim();

    if(email === "" || password === ""){
        alertSignin.innerHTML = 'All fields are important';
        alertSignin.classList.replace('d-none','d-block');
        alertSignin.classList.add('text-danger');
        resetFormLogin();
        return;
    }

    var foundUser = users.find(user => user.email === email && user.password === password);

    if(foundUser){
        localStorage.setItem('loginList', foundUser.name);
        window.location.href = 'welcome.html';
    } else {
        alertSignin.innerHTML = 'Error in Email, Password or Both';
        alertSignin.classList.replace('d-none','d-block');
        alertSignin.classList.add('text-danger');
        resetFormLogin();
    }
}

// =========================
//  تسجيل الخروج
// =========================
if(logoutBtn) logoutBtn.addEventListener('click', logOut);

function logOut() {
    localStorage.removeItem('loginList');
    window.location.href = 'index.html';
}

// =========================
//  عرض رسالة ترحيب
// =========================
if(welcomeSignal && username){
    welcomeSignal.innerHTML = `Welcome ${username}`;
}
