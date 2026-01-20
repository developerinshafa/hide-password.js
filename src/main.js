const name = document.getElementById("name");
const password = document.getElementById("passwordInput");
const eyeIcon = document.getElementById("eyeIcon");
const button = document.getElementById("button");

console.log(name);

eyeIcon.onclick = function(){
    if(password.type == "password"){
        password.type = "text";
        eyeIcon.button = "eye-open-icon";
    } else{
        password.type = "password";
        eyeIcon.button = "eye-close-icon";
    }
}

// button.addEventListener('click',() => {
// //     const storeValue = name.value;
// //     name.value = storeValue.toBotton();
//   name.passwordInput.value = "";
// })
