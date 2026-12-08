        let jam = Number(prompt('Masukkan jam kapan anda ingin pinjam:'))
        let menit = Number(prompt('Masukkan menit kapan anda ingin pinjam:'))


        if (jam >=8 && jam <=15 &&(jam <15 && menit <=59)) {
            let nama =prompt("Masukkan nama anda: ")
            let nis =Number(("Masukkan NIS anda: "))
            let rombel =prompt("Anda rombel apa?:")
            let jenislaptop =prompt('Anda mau laptop jenis apa:')
            
            if(nama != "" && nis != "" && rombel != "" && jenislaptop != "" ) {
                let kartu = prompt('Kartu:')
                let bkp = prompt('BKP:')
                if(kartu == 'Ya' || bkp == 'Ya') {
                    alert('========Peminjaman laptop========' + '\n' +
                        'Nama anda: ' + nama + '\n' +
                        'NIS anda: ' + nis + '\n' +
                        'Rombel anda: ' + rombel + '\n' +
                        'jenis laptop : ' + jenislaptop + '\n'
                    )
                } else {
                    alert('Gaboleh pinjam, karena gada jaminan')
                }
            } else{
                alert('Gabisa pinjam, karena data belum lengkap')
            }
        } else {
            alert('Bukan waktunya')
        }