// Contact form simple validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name && email && message) {
    alert("Thank you, " + name + "! I’ll get back to you soon.");
    this.reset();
  } else {
    alert("Please fill in all fields.");
  }
});