function login(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

if(email=="" || password==""){
    alert("isi Email and Password")
    return
}

let akun = JSON.parse(localStorage.getItem("akun")) || []

let user = akun.find(
    u => u.email === email && u.password === password
)

if(!user){
    alert("email atau password salah")
    return
}

alert("Login Berhasil")
localStorage.setItem("userLogin", JSON.stringify(user))
window.location.href = "dashboard.html"
}