const tabs = document.querySelectorAll(".tab");
const folder = document.getElementById("folder-content");
const gallery = document.getElementById("photo-gallery");
const controls = document.getElementById("gallery-controls");
const pageLabel = document.getElementById("gallery-page");

const modal = document.getElementById("photo-modal");
const modalPhoto = document.getElementById("modal-photo");

let currentTab = "about";
let currentPage = 0;

const profile = {
    id: "profile",
    caption: "Andini Adelia Putri",
    description: "Information Systems Student"
};

// Mengambil foto dari folder assets
function makePhoto(photo) {
    const face = document.createElement("div");
    face.className = "photo-face";

    const img = document.createElement("img");

    img.alt = photo.caption;

    // Jika foto belum tersedia
    img.onerror = function() {
        face.textContent = "Photo unavailable";
        face.classList.add("empty-photo");
    };

    img.src = "assets/" + photo.id + ".jpg";

    face.appendChild(img);

    return face;
}

// Menampilkan foto pada ID card
function showProfile() {
    const button = document.getElementById("profile-photo");
    const face = makePhoto(profile);

    face.style.height = "100%";
    face.style.aspectRatio = "auto";

    button.replaceChildren(face);
}

// Menampilkan konten folder
function showContent(tabName) {
    currentTab = tabName;

    const data = portfolioData[tabName];

    folder.innerHTML =
        "<h2>" + data.title + "</h2>" + data.content;

    folder.scrollTop = 0;

    gallery.dataset.section = tabName;
    gallery.replaceChildren();

    const start = currentPage * 3;
    const photos = data.photos.slice(start, start + 3);

    photos.forEach(function(photo) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "polaroid";

        const caption = document.createElement("p");
        caption.textContent = photo.caption;

        card.append(makePhoto(photo), caption);

        card.addEventListener("click", function() {
            openPhoto(photo);
        });

        gallery.append(card);
    });

    controls.hidden = data.photos.length <= 3;

    pageLabel.textContent =
        (currentPage + 1) + " / " +
        Math.ceil(data.photos.length / 3);
}

// Memperbesar foto
function openPhoto(photo) {
    modalPhoto.replaceChildren(makePhoto(photo));

    document.getElementById("modal-caption").textContent =
        photo.caption;

    document.getElementById("modal-description").textContent =
        "";

    modal.showModal();
}

// Mengganti tab folder
tabs.forEach(function(tab) {
    tab.addEventListener("click", function() {
        tabs.forEach(function(item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        tab.classList.add("active");
        tab.setAttribute("aria-pressed", "true");

        currentPage = 0;

        showContent(tab.dataset.tab);
    });
});

// Mengganti halaman galeri
function changePage(direction) {
    const pages = Math.ceil(
        portfolioData[currentTab].photos.length / 3
    );

    currentPage =
        (currentPage + direction + pages) % pages;

    showContent(currentTab);
}

document.getElementById("next-photos").onclick = function() {
    changePage(1);
};

document.getElementById("previous-photos").onclick = function() {
    changePage(-1);
};

// Membuka foto melalui kamera
document.getElementById("camera-button").onclick = function() {
    openPhoto(portfolioData[currentTab].photos[currentPage * 3]);
};

// Memperbesar foto profil
document.getElementById("profile-photo").onclick = function() {
    openPhoto(profile);
};

// Menutup pop-up
document.getElementById("close-modal").onclick = function() {
    modal.close();
};

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.close();
    }
});

// Tampilan awal website
showContent("about");
showProfile();