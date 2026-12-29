let cartCount = 0;
function addCart() {
  cartCount++;
  const cart = document.getElementById("cart");
  if (cart) cart.innerText = cartCount;
  alert("Product added to cart successfully!");
}
function validateSignup(event) {
  event.preventDefault();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  if (password !== confirmPassword) { alert("Passwords do not match!"); return; }
  alert("Account created successfully!");
  window.location.href = "login.html";
}
function validateLogin(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  if (email && password) { alert("Login successful!"); window.location.href = "index.html"; }
}
