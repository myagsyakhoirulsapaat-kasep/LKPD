    // for (let tahun = 1600; tahun <= 2024; tahun += 4) {
    //         if (tahun % 4 === 0 && tahun % 100 !== 0 || tahun % 400 === 0) {
    //             console.log(`${tahun} ini tahun kabisat`);
    //         } else {
    //             console.log(`${tahun} ini bukan tahun kabisat`);
    //         }
    //     }

    //     function tahunKabisat() {
    //     let tahun = 1600;
    //     while (tahun <= 2024) {
    //         if (tahun % 4 === 0 && tahun % 100 !== 0 || tahun % 400 === 0) {
    //             console.log(`${tahun} ini adalah tahun kabisat`);
    //         } else {
    //             console.log(`${tahun} ini bukan tahun kabisat`);
    //         }
    //         tahun += 4; 
    //     }
    // }
    // tahunKabisat();

    function tahunKabisat2() {
        let tahun = 1600; 
    do {
        if (tahun % 4 === 0 && tahun % 100 !== 0 || tahun % 400 === 0) {
            console.log(`${tahun} ini adalah tahun kabisat (29 hari di bulan Februari)`);
        } else {
            console.log(`${tahun} ini bukan tahun kabisat`);
        }
        tahun += 4;
    } while (tahun <= 2024);
}
tahunKabisat2();