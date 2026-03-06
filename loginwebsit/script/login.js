let loginform = document.getElementById("loginform");

loginform.addEventListener("submit", function (event) {
  event.preventDefault();
  let email = document.getElementById("email");
  let password = document.getElementById("password");
  let emailerr = document.getElementById("emailerror");
  let passworderr = document.getElementById("passworderror");

  const togglePassword = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("password");

  emailerr.textContent = "";
  passworderr.textContent = "";
  email.classList.remove("error-input");
  password.classList.remove("error_input");

  if (email.value === "") {
    emailerr.textContent = "Please enter email";
    email.classList.add("error-input");
    return;
  }
  if (password.value === "") {
    passworderr.textContent = "Please enter password";
    password.classList.add("error-input");
    return;
  }
  if (password.value.length < 6) {
    passworderr.textContent = "Password must be at least 6 characters Long";
    password.classList.add("error-input");
    return;
  }
  console.log(togglePassword);
  console.log(passwordInput);
  togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
    } else {
      passwordInput.type = "password";
    }
  });

  alert("Login successful");
});
