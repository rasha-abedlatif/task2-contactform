document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const consent = document.getElementById("consent");
  const errorMsg = document.getElementById("error");

  // Clear previous error
  errorMsg.textContent = "";

  if (!firstName.value.trim()) {
    errorMsg.textContent = "Please enter your first name.";
    firstName.focus();
    return;
  }

  if (!lastName.value.trim()) {
    errorMsg.textContent = "Please enter your last name.";
    lastName.focus();
    return;
  }

  if (!email.value.trim()) {
    errorMsg.textContent = "Please enter your email.";
    email.focus();
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    errorMsg.textContent = "Please enter a valid email address.";
    email.focus();
    return;
  }

  if (!subject.value.trim()) {
    errorMsg.textContent = "Please enter a subject.";
    subject.focus();
    return;
  }

  if (!message.value.trim()) {
    errorMsg.textContent = "Please enter your message.";
    message.focus();
    return;
  }

  if (!consent.checked) {
    errorMsg.textContent = "You must consent before submitting.";
    consent.focus();
    return;
  }

  // If all fields are valid
  errorMsg.textContent = "";
  alert("Form submitted successfully!");
  this.reset();
});
