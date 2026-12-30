let firstN = document.getElementById("firstName");
let lastN = document.getElementById("lastName");
let email = document.getElementById("email");
let password = document.getElementById("password");
let btn = document.getElementById("btnSubmit");
let paraError = document.getElementById("paraError");
btn.onclick = function () {
	console.log("Hi ");
	if (firstN.value.trim() === "") {
		paraError.textContent = "First Must not be empty";
	} else if (lastN.value.trim() === "") {
		paraError.textContent = "Last Name must not be empty";
	} else if (email.value.trim() === "") {
		paraError.textContent = "Email must not be empty";
	} else if (password.value.trim() === "") {
		paraError.textContent = "Password must not be empty";
	} else if (!email.value.endsWith("@gmail.com")) {
		paraError.textContent = "Email must ends with @gmail.com";
	} else if (password.value.trim().length < 8) {
		paraError.textContent = "Password must be of length 8";
	} else {
		paraError.textContent = "";
		alert("Registration Successful");
	}
};