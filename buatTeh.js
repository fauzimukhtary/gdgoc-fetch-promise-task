const buatTeh = (gula) =>
  new Promise((resolve, reject) => {
    console.log("Sedang merebus air...");

    setTimeout(() => {
      if (gula === "Gula Batu") resolve("Teh Gula Batu Siap Dinikmati.");
      else reject("Sorry, Stok Abis.");
    }, 2000);
  });

buatTeh("Gula Batu")
  .then((hasil) => console.log(hasil))
  .catch((error) => console.log(error));