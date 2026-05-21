function daftarKursus(namaKursus, biaya, durasi){

let user = JSON.parse(localStorage.getItem("userLogin"))

if(!user){
    alert("Please log in first")
    window.location.href="../index.html"
    return
}

let data = JSON.parse(localStorage.getItem("kursus")) || []

let sudahDaftar = data.find(
    item => item.email === user.email && item.namaKursus === namaKursus
)

if(sudahDaftar){
    alert("Anda Sudah Daftar kursus ini")
    return
}

data.push({
    email: user.email,
    namaKursus: namaKursus,
    biaya: biaya,
    durasi: durasi
})

localStorage.setItem("kursus", JSON.stringify(data))
alert("Pendaftaran Berhasil")
window.location.href="riwayat.html"
}