document.addEventListener("DOMContentLoaded", function () {
  const splashScreen = document.getElementById("splash-screen");
  const registerScreen = document.getElementById("register-screen");
  const homeScreen = document.getElementById("home-screen");
  const registerForm = document.getElementById("register-form");

  const notFoundScreen = document.getElementById("not-found-screen");
  const backNotFound = document.getElementById("back-not-found");
  const tryAgain = document.getElementById("try-again");

  // HALAMAN INPUT BARCODE
  const scanScreen = document.getElementById("scan-screen");
  const scanButton = document.getElementById("scan-button");
  const backHome = document.getElementById("back-home");

  const barcodeInput = document.getElementById("barcode-input");
  const searchBarcode = document.getElementById("search-barcode");
  const barcodeError = document.getElementById("barcode-error");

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


  // BERANDA KE HALAMAN INPUT BARCODE
  scanButton.addEventListener("click", function () {
    homeScreen.classList.add("hidden");
    scanScreen.classList.remove("hidden");

    barcodeInput.value = "";
    barcodeError.textContent = "";
    barcodeError.classList.add("hidden");
  });

  // KEMBALI KE BERANDA
  backHome.addEventListener("click", function () {
    scanScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });

  // PENCARIAN PRODUK BERDASARKAN BARCODE
  searchBarcode.addEventListener("click", async function () {
    const barcode = barcodeInput.value.trim();

    // Validasi input barcode
    if (!/^\d{8,14}$/.test(barcode)) {
      barcodeError.textContent =
        "Masukkan barcode berupa 8–14 digit angka.";

      barcodeError.classList.remove("hidden");
      return;
    }

    // Menampilkan status pencarian
    barcodeError.textContent = "Sedang mencari produk...";
    barcodeError.classList.remove("hidden");

    searchBarcode.disabled = true;
    searchBarcode.textContent = "MENCARI...";

    try {
// Mengambil data produk dari Open Food Facts
const response = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${barcode}.json`
);

// Jika server memberikan status 404, tampilkan Product Not Found
if (response.status === 404) {
    scanScreen.classList.add("hidden");
    notFoundScreen.classList.remove("hidden");
    return;
}

// Jika terjadi masalah server lainnya
if (!response.ok) {
    throw new Error("Gagal menghubungi server.");
}

const data = await response.json();

// Jika produk tidak ditemukan
if (data.status !== 1 || !data.product) {
    scanScreen.classList.add("hidden");
    notFoundScreen.classList.remove("hidden");
    return;
}
      const product = data.product;
      const nutriments = product.nutriments || {};

      // Mengambil informasi nutrisi per 100 gram
      const sugar = nutriments.sugars_100g;
      const fat = nutriments.fat_100g;
      const salt = nutriments.salt_100g;

      // Memastikan setidaknya ada informasi nutrisi
      if (
        sugar == null &&
        fat == null &&
        salt == null
      ) {
        scanScreen.classList.add("hidden");
        notFoundScreen.classList.remove("hidden");
        return;
      }

      // Nama produk dari Open Food Facts
      const productName =
        product.product_name || "Nama produk tidak tersedia";

      // Menyimpan data nutrisi agar bisa digunakan
      // oleh fitur perhitungan yang sudah ada
      nutritionData[productName] = {
        sugar: sugar == null ? null : Number(sugar),
        fat: fat == null ? null : Number(fat),
        salt: salt == null ? null : Number(salt),
      };

      // Menampilkan gambar produk
      detailImage.src = product.image_url || "";

      // Menampilkan nama produk
      detailName.textContent = productName;

      // Menampilkan deskripsi produk
      detailDescription.textContent =
        product.brands || "Informasi merek tidak tersedia.";

      // Mengatur tinggi grafik nutrisi
      const availableValues = [
        sugar,
        fat,
        salt
      ].filter(value => value != null && Number.isFinite(Number(value)));

      const nilaiTerbesar = Math.max(...availableValues);

      sugarBar.style.height =
        sugar == null || nilaiTerbesar === 0
          ? "0%"
          : (Number(sugar) / nilaiTerbesar) * 90 + "%";

      fatBar.style.height =
        fat == null || nilaiTerbesar === 0
          ? "0%"
          : (Number(fat) / nilaiTerbesar) * 90 + "%";

      saltBar.style.height =
        salt == null || nilaiTerbesar === 0
          ? "0%"
          : (Number(salt) / nilaiTerbesar) * 90 + "%";

      // Berpindah ke halaman detail produk
      scanScreen.classList.add("hidden");
      detailScreen.classList.remove("hidden");

    } catch (error) {
      console.error("Kesalahan pencarian produk:", error);

      barcodeError.textContent =
        "Terjadi kesalahan saat mencari produk. Periksa koneksi internet dan coba lagi.";

      barcodeError.classList.remove("hidden");

    } finally {
      searchBarcode.disabled = false;
      searchBarcode.textContent = "CARI PRODUK ➜";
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

  // data nutrisi sementara
  const nutritionData = {
    "Sandwich Cokelat Sari Roti 42 g": {
      sugar: 10,
      fat: 5,
      salt: 0.5,
    },
    "Cimory Almond Milk 250 ml": {
      sugar: 4,
      fat: 2,
      salt: 0.1,
    },
    "Tango Wafer Vanilla Delight 39 g": {
      sugar: 25,
      fat: 15,
      salt: 0.3,
    },
    "Teh Botol 300 ml": {
      sugar: 8,
      fat: 0,
      salt: 0.02,
    },
    "Yakult 325 ml": {
      sugar: 14,
      fat: 0,
      salt: 0.01,
    },
    "Teh Pucuk Harum 350 ml": {
      sugar: 7.5,
      fat: 0,
      salt: 0.004,
    },
    "Indomie Goreng 85 g": {
      sugar: 7.059,
      fat: 18.824,
      salt: 2.556,
    },
    "Indomie Goreng Rendang 91 g": {
      sugar: 6.593,
      fat: 21.978,
      salt: 2.912,
    },
    "Indomie Goreng Aceh 90 g": {
      sugar: 6.667,
      fat: 21.111,
      salt: 0.878,
    },
    "Pop Mie Rasa Baso 75 g": {
      sugar: 6.667,
      fat: 20,
      salt: 0.96,
    },
    "Pop Mie Rasa Ayam 75 g": {
      sugar: 3.333,
      fat: 18.333,
      salt: 4.325,
    },
    "Beng-beng 25 g": {
      sugar: 35,
      fat: 25,
      salt: 0.125,
    },
    "Ultra Milk Rasa Coklat 250 ml": {
      sugar: 9.5,
      fat: 2,
      salt: 0.056,
    },
    "Ultra Milk Rasa Stroberi 250 ml": {
      sugar: 6.8,
      fat: 17.2,
      salt: null,
    },
    "Roti Sobek Cokelat 214 g": {
      sugar: 14.019,
      fat: 10.28,
      salt: 0.243,
    },
    "Teh Kotak 300 ml": {
      sugar: 16,
      fat: 0,
      salt: 0.025,
    },
    "Nabati Wafer Richoco 37 g": {
      sugar: 33.333,
      fat: 20,
      salt: 0.423,
    },
  };

  // more info produk
  const moreInfoButtons = document.querySelectorAll(".more-info-btn");

  const detailScreen = document.getElementById("detail-screen");
  const backDetail = document.getElementById("back-detail");

  const detailImage = document.getElementById("detail-image");
  const detailName = document.getElementById("detail-name");
  const detailDescription = document.getElementById("detail-description");

  const sugarBar = document.querySelector(".nutrition-bar.sugar");
  const fatBar = document.querySelector(".nutrition-bar.fat");
  const saltBar = document.querySelector(".nutrition-bar.salt");

  const productDescriptions = [
    "Sandwich Cokelat Sari Roti merupakan produk roti yang praktis untuk dikonsumsi.",
    "Cimory Almond Milk merupakan minuman berbahan dasar almond.",
    "Tango Wafer Vanilla Delight merupakan camilan wafer dengan lapisan krim.",
    "Teh Botol merupakan minuman teh siap minum.",
    "Yakult merupakan minuman susu fermentasi.",
    "Teh Pucuk Harum merupakan minuman teh siap saji beraroma melati.",
    "Indomie Goreng merupakan mi instan tanpa kuah dengan perpaduan bumbu gurih, kecap manis, saus sambal, dan taburan bawang goreng.",
    "Indomie Goreng Rendang merupakan varian mi instan goreng dengan racikan bumbu rempah rendang khas Minang.",
    "Indomie Goreng Aceh merupakan varian mi instan goreng bertekstur mi lebih tebal dengan bumbu rempah khas Aceh.",
    "Pop Mie Rasa Baso merupakan mi instan kuah dalam kemasan cup praktis dengan kuah kaldu sapi dan potongan bakso kering.",
    "Pop Mie Rasa Ayam merupakan mi instan kuah dalam kemasan cup praktis dengan cita rasa kaldu ayam yang gurih.",
    "Beng-Beng merupakan camilan wafer renyah berlapis karamel dan rice crispy yang diselimuti cokelat susu.",
    "Ultra Milk Rasa Coklat merupakan minuman susu cair segar UHT dalam kemasan kotak dengan perpaduan rasa cokelat yang manis dan gurih.",
    "Ultra Milk Rasa Stroberi merupakan minuman susu cair segar UHT dalam kemasan kotak dengan cita rasa buah stroberi yang manis dan menyegarkan.",
    "Roti Sobek Coklat merupakan roti manis lembut berbentuk potongan yang mudah disobek dengan isian pasta atau selai cokelat di dalamnya.",
    "Teh Kotak merupakan minuman teh melati siap minum dalam kemasan kotak aseptik yang dibuat dari ekstrak daun teh dan bunga melati.",
    "Nabati Wafer Richoco merupakan makanan ringan berupa wafer renyah berlapis krim cokelat tebal yang kaya rasa.",
  ];

  moreInfoButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const foodCard = button.closest(".food-card");

      const image = foodCard.querySelector("img");
      const name = foodCard.querySelector("h3").textContent;

      detailImage.src = image ? image.src : "";
      detailName.textContent = name;

      const nutrition = nutritionData[name];

      if (nutrition) {
        let nilaiTerbesar = nutrition.sugar;

        if (nutrition.fat > nilaiTerbesar) {
          nilaiTerbesar = nutrition.fat;
        }

        if (nutrition.salt !== null && nutrition.salt > nilaiTerbesar) {
          nilaiTerbesar = nutrition.salt;
        }

        sugarBar.style.height = (nutrition.sugar / nilaiTerbesar) * 90 + "%";
        fatBar.style.height = (nutrition.fat / nilaiTerbesar) * 90 + "%";

        if (nutrition.salt !== null) {
          saltBar.style.height = (nutrition.salt / nilaiTerbesar) * 90 + "%";
        } else {
          saltBar.style.height = "0%";
        }
      }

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

  const consumptionDate = document.getElementById("consumption-date");
  const saveHistory = document.getElementById("save-history");

  // kalender
  const calendarDate = document.getElementById("calendar-date");
  const monthYear = document.getElementById("month-year");
  const prevMonth = document.getElementById("prev-month");
  const nextMonth = document.getElementById("next-month");

  let currentMonth = new Date().getMonth();
  let currentYear = new Date().getFullYear();

  function showCalendar() {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    monthYear.textContent = monthNames[currentMonth] + " " + currentYear;
    calendarDate.innerHTML = "";

    let startDay = firstDay === 0 ? 6 : firstDay - 1;

    for (let i = 0; i < startDay; i++) {
      calendarDate.innerHTML += "<span></span>";
    }

    for (let day = 1; day <= totalDays; day++) {
      const button = document.createElement("button");

      button.textContent = day;

      button.addEventListener("click", function () {
        const month = currentMonth + 1;

        consumptionDate.value =
          currentYear +
          "-" +
          String(month).padStart(2, "0") +
          "-" +
          String(day).padStart(2, "0");

        const allDates = calendarDate.querySelectorAll("button");

        allDates.forEach(function (date) {
          date.classList.remove("selected");
        });

        button.classList.add("selected");
      });

      calendarDate.appendChild(button);
    }
  }

  prevMonth.addEventListener("click", function () {
    currentMonth--;

    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }

    showCalendar();
  });

  nextMonth.addEventListener("click", function () {
    currentMonth++;

    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }

    showCalendar();
  });

  showCalendar();

  checkResult.addEventListener("click", function () {
    const portion = Number(portionInput.value);

    if (!Number.isFinite(portion) || portion <= 0) {
      alert("Masukkan jumlah gram terlebih dahulu!");
      return;
    }

    const productName = detailName.textContent;
    const nutrition = nutritionData[productName];

    if (!nutrition) {
      alert("Data nutrisi tidak ditemukan!");
      return;
    }

    const sugar =
      nutrition.sugar != null
        ? (nutrition.sugar * portion) / 100
        : null;

    const fat =
      nutrition.fat != null
        ? (nutrition.fat * portion) / 100
        : null;

    const salt =
      nutrition.salt != null
        ? (nutrition.salt * portion) / 100
        : null;

    resultImage.src = detailImage.src;
    resultName.textContent = productName;
    resultPortion.textContent = "Porsi: " + portion + " gram";

    resultSugar.textContent =
      sugar == null ? "Data tidak tersedia" : sugar.toFixed(2) + " gram";

    resultFat.textContent =
      fat == null ? "Data tidak tersedia" : fat.toFixed(2) + " gram";

    if (nutrition.salt == null) {
      resultSalt.textContent = "Data tidak tersedia";
    } else {
      resultSalt.textContent = salt.toFixed(2) + " gram";
    }

    detailScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
  });

  // Kembali ke Detail
  backResult.addEventListener("click", function () {
    resultScreen.classList.add("hidden");
    detailScreen.classList.remove("hidden");
  });

  // HALAMAN FOOD HISTORY
  const historyScreen = document.getElementById("history-screen");
  const historyList = document.getElementById("history-list");
  const backHistory = document.getElementById("back-history");

  // membuka food history dari home
  const historyButton = document.getElementById("history-button");

  historyButton.addEventListener("click", function () {
    showHistory();

    homeScreen.classList.add("hidden");
    historyScreen.classList.remove("hidden");
  });

  // menampilkan riwayat makanan
  function showHistory() {
    const history = JSON.parse(localStorage.getItem("foodHistory")) || [];

    historyList.innerHTML = "";

    if (history.length === 0) {
      historyList.innerHTML =
        '<p class="empty-history">Belum ada makanan yang disimpan.</p>';
      return;
    }

    history.forEach(function (data) {
      const card = document.createElement("div");
      card.classList.add("history-card");

      card.innerHTML = `
    <h3>${data.name}</h3>
    <p>${data.date}</p>
    <p>${data.portion}</p>
    <p>Gula: ${data.sugar}</p>
    <p>Lemak: ${data.fat}</p>
    <p>Garam: ${data.salt}</p>
`;

      historyList.appendChild(card);
    });
  }

  // tombol save to history
  saveHistory.addEventListener("click", function () {
    if (consumptionDate.value === "") {
      alert("Pilih tanggal konsumsi terlebih dahulu!");
      return;
    }

    const history = JSON.parse(localStorage.getItem("foodHistory")) || [];

    const dataHistory = {
      name: resultName.textContent,
      portion: resultPortion.textContent,
      sugar: resultSugar.textContent,
      fat: resultFat.textContent,
      salt: resultSalt.textContent,
      date: consumptionDate.value,
      image: resultImage.src,
    };

    history.push(dataHistory);

    localStorage.setItem("foodHistory", JSON.stringify(history));

    alert("Hasil berhasil disimpan!");

    showHistory();

    resultScreen.classList.add("hidden");
    historyScreen.classList.remove("hidden");
  });

  // kembali ke home
  backHistory.addEventListener("click", function () {
    historyScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });

// KEMBALI DARI PRODUCT NOT FOUND KE INPUT BARCODE
backNotFound.addEventListener("click", function () {
    notFoundScreen.classList.add("hidden");
    scanScreen.classList.remove("hidden");
});

// COBA CARI PRODUK LAGI
tryAgain.addEventListener("click", function () {
    notFoundScreen.classList.add("hidden");
    scanScreen.classList.remove("hidden");

    barcodeInput.value = "";
    barcodeError.textContent = "";
    barcodeError.classList.add("hidden");
});
});
