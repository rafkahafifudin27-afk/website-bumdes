// Data Destinasi Wisata Desa Sembung
const destinations = [
    {
        title: 'Pemancingan & Rumah Makan Ikan Bakar',
        category: 'kuliner-rekreasi',
        badge: 'Kuliner & Rekreasi',
        desc: 'Nikmati serunya memancing bersama keluarga dilanjutkan dengan kuliner ikan bakar segar di tepi kolam Desa Sembung.',
        img: 'assets/img/pemancingan-1.jpg'
    },
    {
        title: 'Wisata Edukasi Miniatur Ka\'bah',
        category: 'edukasi',
        badge: 'Wisata Edukasi',
        desc: 'Sarana edukasi manasik haji dan umroh yang nyaman untuk pelajar, instansi, maupun masyarakat umum.',
        img: 'assets/img/edukasi-1.jpg'
    },
    {
        title: 'Suasana Pedesaan & Gazebo Santai',
        category: 'alam',
        badge: 'Wisata Alam',
        desc: 'Area bersantai dengan udara sejuk pedesaan yang cocok untuk acara kumpul keluarga atau komunitas.',
        img: 'assets/img/pemancingan-2.jpg'
    }
];

// Data Galeri Foto
const galleryItems = [
    {
        title: 'Area Kolam Pemancingan Desa Sembung',
        category: 'pemancingan',
        img: 'assets/img/pemancingan-1.jpg'
    },
    {
        title: 'Suasana Wisata Pemancingan',
        category: 'pemancingan',
        img: 'assets/img/pemancingan-2.jpg'
    },
    {
        title: 'Gazebo & Tempat Santai Pemancingan',
        category: 'pemancingan',
        img: 'assets/img/pemancingan-3.jpg'
    },
    {
        title: 'Kegiatan Wisata Edukasi',
        category: 'edukasi',
        img: 'assets/img/edukasi-1.jpg'
    }
];

// Placeholder SVG jika gambar lokal belum dimasukkan
const placeholderImg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">' +
    '<rect fill="#e2e8f0" width="600" height="400"/>' +
    '<text fill="#64748b" font-family="Arial" font-size="20" dy="10" font-weight="bold" x="50%" y="50%" text-anchor="middle">Letakkan foto di assets/img/</text>' +
    '</svg>'
);

// Render Kartu Destinasi
const destGrid = document.getElementById('destinations-grid');
function renderDestinations(filter = 'all') {
    destGrid.innerHTML = '';
    const filtered = filter === 'all'
        ? destinations
        : destinations.filter(item => item.category === filter);

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.title}" onerror="this.src='${placeholderImg}'">
            <div class="card-body">
                <span class="card-badge">${item.badge}</span>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        destGrid.appendChild(card);
    });
}

// Render Galeri
const galleryGrid = document.getElementById('gallery-grid');
function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    const filtered = filter === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === filter);

    filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `<img src="${item.img}" alt="${item.title}" onerror="this.src='${placeholderImg}'">`;
        div.addEventListener('click', () => openLightbox(item.img, item.title));
        galleryGrid.appendChild(div);
    });
}

// Filter Events
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderDestinations(btn.dataset.filter);
    });
});

document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGallery(btn.dataset.gfilter);
    });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxImg.onerror = () => { lightboxImg.src = placeholderImg; };
    lightboxCaption.textContent = title;
    lightbox.classList.add('open');
}

lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Initial Render
renderDestinations();
renderGallery();
```[cite: 8]

---

