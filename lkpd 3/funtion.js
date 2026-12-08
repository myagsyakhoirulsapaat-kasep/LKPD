let berat = Number(prompt("Masukkan berat jeruk (kg):"));
function hargabuah(berat) {
    let hargaPergram= 500;
    let totalHarga = berat * hargaPergram * 10;
    let diskon = totalHarga * 0.05;
    let hargaSetelahDiskon = totalHarga - diskon;
    return hargaSetelahDiskon;
}

alert("Total harga jeruk setelah diskon: Rp " + hargabuah(berat));