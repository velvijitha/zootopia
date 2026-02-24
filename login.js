function login() {
  const role = document.getElementById("role").value;
  const password = document.getElementById("password").value;

  if (role === "admin" && password === "admin123") {
    localStorage.setItem("role", "admin");
    window.location.href = "zootopia.html";
  } 
  else if (role === "citizen" && password === "citizen123") {
    localStorage.setItem("role", "citizen");
    window.location.href = "zootopia.html";
  } 
  else {
    alert("Invalid role or password!");
  }
}
