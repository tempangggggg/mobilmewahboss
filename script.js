
// SUPABASE CONFIGURATION
const SUPABASE_URL =
"https://ryecmhooslhowtkxbzmt.supabase.co";

const SUPABASE_KEY =
"sb_publishable_f-fkye415kKxRpifhrUraQ_N4r1WSqT";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// DATA MOBIL
const cars = [
    {
        name: "Porsche 911 Carrera",
        price: "Rp 4.850.000.000",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
    },
    {
        name: "Mercedes Benz G63",
        price: "Rp 7.250.000.000",
        image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=800"
    },
    {
        name: "Lamborghini Huracan",
        price: "Rp 11.200.000.000",
        image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800"
    },
    {
        name: "BMW i7",
        price: "Rp 3.350.000.000",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800"
    },
    {
        name: "Range Rover Sport",
        price: "Rp 4.650.000.000",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800"
    },
    {
        name: "Ferrari Roma",
        price: "Rp 8.900.000.000",
        image: "https://images.unsplash.com/photo-1592198084033-a53d7f5f3e2e?w=800"
    }
];

// MENAMPILKAN MOBIL
const carGrid = document.getElementById("carGrid");

function displayCars(data) {
    carGrid.innerHTML = "";

    data.forEach(car => {
        carGrid.innerHTML += `
            <div class="car-card">
                <img src="${car.image}" alt="${car.name}">

                <div class="car-info">
                    <h3>${car.name}</h3>
                    <p>${car.price}</p>

                    <button onclick="buyCar('${car.name}')">
                        DETAIL / BELI
                    </button>
                </div>
            </div>
        `;
    });
}

displayCars(cars);

// PENCARIAN MOBIL
document.getElementById("searchInput")
.addEventListener("input", function() {

    const keyword = this.value.toLowerCase();

    const filtered = cars.filter(car =>
        car.name.toLowerCase().includes(keyword)
    );

    displayCars(filtered);
});

// WHATSAPP PEMBELIAN
function buyCar(name) {
    const message = encodeURIComponent(
        "Halo LUXETIME, saya tertarik membeli " + name
    );

    window.open(
        "https://wa.me/6281234567890?text=" + message,
        "_blank"
    );
}

// LOGIN MODAL
const modal = document.getElementById("authModal");

document.getElementById("loginOpen")
.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

document.getElementById("closeAuth")
.addEventListener("click", () => {
    modal.classList.add("hidden");
});

// LOGIN / REGISTER
let mode = "login";

document.getElementById("switchAuth")
.addEventListener("click", function() {

    mode = mode === "login" ? "signup" : "login";

    document.getElementById("authTitle").textContent =
        mode === "login" ? "WELCOME BACK" : "CREATE ACCOUNT";

    document.getElementById("authSubmit").textContent =
        mode === "login" ? "LOGIN" : "REGISTER";

    this.textContent =
        mode === "login" ? "Daftar" : "Login";
});

// PROSES AUTENTIKASI
document.getElementById("authForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    const email =
        document.getElementById("authEmail").value;

    const password =
        document.getElementById("authPassword").value;

    const message =
        document.getElementById("authMessage");

    const button =
        document.getElementById("authSubmit");

    button.disabled = true;
    message.textContent = "Memproses...";

    try {

        let result;

        if (mode === "login") {

            result = await db.auth.signInWithPassword({
                email,
                password
            });

        } else {

            result = await db.auth.signUp({
                email,
                password
            });

        }

        if (result.error) {
            throw result.error;
        }

        if (mode === "signup" && !result.data.session) {
            message.textContent =
                "Pendaftaran berhasil. Silakan cek email untuk verifikasi.";
        } else {
            message.textContent =
                "Berhasil masuk ke LUXETIME!";

            modal.classList.add("hidden");
            alert("Selamat datang di LUXETIME!");
        }

    } catch (error) {

        message.textContent = error.message;

    } finally {
        button.disabled = false;
    }
});

// CEK SESSION
async function checkLogin() {

    const { data, error } =
        await db.auth.getSession();

    if (error) {
        console.error(error);
        return;
    }

    if (data.session) {
        console.log(
            "Login sebagai:",
            data.session.user.email
        );
    }
}

checkLogin();
