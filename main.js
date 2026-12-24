document.addEventListener("DOMContentLoaded", function () {
  const splashScreen = document.getElementById("splash-screen");
  const registerScreen = document.getElementById("register-screen");
  const homeScreen = document.getElementById("home-screen");
  const registerForm = document.getElementById("register-form");

  const scanScreen = document.getElementById("scan-screen");
  const scanButton = document.getElementById("scan-button");
  const backHome = document.getElementById("back-home");
  const scanNow = document.getElementById("scan-now");

  const barcodeResult = document.getElementById("barcode-result");
  const barcodeNumber = document.getElementById("barcode-number");

  let barcodeScanner = null;
  let isScanning = false;
  let isProcessing = false;

  // halaman register
  setTimeout(function () {
    splashScreen.classList.add("hidden");
    registerScreen.classList.remove("hidden");
  }, 2000);

  // transisi register ke beranda
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();

    document.getElementById("display-username").textContent =
      username.toUpperCase();

    registerScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });

  // beranda ke halaman scan produk
  scanButton.addEventListener("click", function () {
    homeScreen.classList.add("hidden");
    scanScreen.classList.remove("hidden");
  });

  // pemberhentian dan pembersihan scanner
  async function stopScanner() {
    if (!barcodeScanner) return;

    try {
      if (isScanning) {
        await barcodeScanner.stop();
      }

      isScanning = false;

      await barcodeScanner.clear();
      barcodeScanner = null;

      console.log("Scanner berhasil dihentikan dan dibersihkan.");
    } catch (error) {
      console.error("Gagal membersihkan scanner:", error);
      isScanning = false;
      barcodeScanner = null;
    }
  }

  // balik ke beranda
  backHome.addEventListener("click", async function () {
    await stopScanner();

    scanScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");

    barcodeResult.classList.add("hidden");
    barcodeNumber.textContent = "";
  });

  // scan barcode produk
  scanNow.addEventListener("click", async function () {
    if (isScanning) return;

    if (typeof Html5Qrcode === "undefined") {
      alert("Library barcode belum berhasil dimuat.");
      return;
    }

    try {
      barcodeResult.classList.add("hidden");
      barcodeNumber.textContent = "";
      isProcessing = false;

      barcodeScanner = new Html5Qrcode("reader", {
        formatsToSupport: [
          Html5QrcodeSupportedFormats.EAN_13,
          Html5QrcodeSupportedFormats.EAN_8,
          Html5QrcodeSupportedFormats.UPC_A,
          Html5QrcodeSupportedFormats.UPC_E,
          Html5QrcodeSupportedFormats.CODE_128,
          Html5QrcodeSupportedFormats.CODE_39,
          Html5QrcodeSupportedFormats.ITF,
        ],
      });

      isScanning = true;

      await barcodeScanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: {
            width: 280,
            height: 150,
          },
          aspectRatio: 1.777,
        },

        async function (decodedText) {
          if (isProcessing) return;

          isProcessing = true;

          console.log("BARCODE BERHASIL:", decodedText);

          barcodeNumber.textContent = decodedText;
          barcodeResult.classList.remove("hidden");

          await stopScanner();
        },

        function (errorMessage) {
          // tampilan tulisan 'error' jika scanner rusak
        },
      );

      console.log("Scanner berhasil dijalankan.");
    } catch (error) {
      console.error("Kesalahan scanner:", error);

      isScanning = false;

      if (barcodeScanner) {
        try {
          await barcodeScanner.clear();
        } catch (clearError) {
          console.error("Gagal membersihkan scanner:", clearError);
        }

        barcodeScanner = null;
      }

      alert("Gagal memulai scanner. Periksa Console.");
    }
  });

  // search food
  const searchInput = document.querySelector(".search-bar input");
  const foodCards = document.querySelectorAll(".food-card");

  const noResult = document.createElement("p");
  noResult.textContent = "Food not found!";
  noResult.classList.add("no-result");
  noResult.style.display = "none";

  document.querySelector(".food-grid").appendChild(noResult);

  searchInput.addEventListener("input", function () {
    const keyword = searchInput.value.toLowerCase();
    let found = false;

    foodCards.forEach(function (card) {
      const foodName = card.querySelector("h3").textContent.toLowerCase();

      if (foodName.includes(keyword)) {
        card.style.display = "";
        found = true;
      } else {
        card.style.display = "none";
      }
    });

    noResult.style.display = found ? "none" : "block";
  });

  // more info produk
  const moreInfoButtons = document.querySelectorAll(".more-info-btn");

  const detailScreen = document.getElementById("detail-screen");
  const backDetail = document.getElementById("back-detail");

  const detailImage = document.getElementById("detail-image");
  const detailName = document.getElementById("detail-name");
  const detailDescription = document.getElementById("detail-description");

  const productDescriptions = [
    "Sari Roti merupakan produk roti yang praktis untuk dikonsumsi.",
    "Cimory Almond Milk merupakan minuman berbahan dasar almond.",
    "Tango Wafer merupakan camilan wafer dengan lapisan krim.",
    "Teh Botol merupakan minuman teh siap minum.",
    "Yakult merupakan minuman susu fermentasi.",
  ];

  moreInfoButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const foodCard = button.closest(".food-card");

      const image = foodCard.querySelector("img");
      const name = foodCard.querySelector("h3").textContent;

      detailImage.src = image ? image.src : "";
      detailName.textContent = name;

      const productIndex = Array.from(foodCard.parentElement.children).indexOf(
        foodCard,
      );

      detailDescription.textContent =
        productDescriptions[productIndex] || "Informasi produk belum tersedia.";

      homeScreen.classList.add("hidden");
      detailScreen.classList.remove("hidden");
    });
  });

  // balik ke beranda
  backDetail.addEventListener("click", function () {
    detailScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });

  // cek result
  const checkResult = document.getElementById("check-result");
  const portionInput = document.getElementById("portion-input");

  const resultScreen = document.getElementById("result-screen");
  const backResult = document.getElementById("back-result");

  const resultImage = document.getElementById("result-image");
  const resultName = document.getElementById("result-name");
  const resultPortion = document.getElementById("result-portion");

  const resultSugar = document.getElementById("result-sugar");
  const resultFat = document.getElementById("result-fat");
  const resultSalt = document.getElementById("result-salt");

  // data nutrisi sementara
  const nutritionData = {
    "Sari Roti": {
      sugar: 10,
      fat: 5,
      salt: 0.5,
    },
    "Cimory Almond Milk": {
      sugar: 4,
      fat: 2,
      salt: 0.1,
    },
    "Tango Wafer": {
      sugar: 25,
      fat: 15,
      salt: 0.3,
    },
    "Teh Botol": {
      sugar: 8,
      fat: 0,
      salt: 0.02,
    },
    Yakult: {
      sugar: 14,
      fat: 0,
      salt: 0.01,
    },
  };

  checkResult.addEventListener("click", function () {
    const portion = Number(portionInput.value);

    if (!portion || portion <= 0) {
      alert("Masukkan jumlah gram terlebih dahulu!");
      return;
    }

    resultImage.src = detailImage.src;
    resultName.textContent = detailName.textContent;
    resultPortion.textContent = "Porsi: " + portion + " gram";

    detailScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
  });

  // Kembali ke Detail
  backResult.addEventListener("click", function () {
    resultScreen.classList.add("hidden");
    detailScreen.classList.remove("hidden");
  });
});
