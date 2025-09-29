const STORAGE_KEY = 'dataSiswa';
let dataSiswa = [];

// --- FUNGSI UTAMA NAVIGASI ---
function showPage(pageId) {
    // Sembunyikan semua halaman
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.remove('active');
    });
    // Tampilkan halaman yang diminta
    document.getElementById(pageId).classList.add('active');

    // Jika masuk ke halaman Data Siswa, muat ulang tabel
    if (pageId === 'data-siswa') {
        renderTabelSiswa();
    }
    // Jika masuk ke Dashboard, muat ulang statistik
    if (pageId === 'dashboard-ringkasan') {
        renderStatistik();
    }
}

// --- FUNGSI MANAJEMEN DATA (Local Storage) ---
function loadData() {
    const storedData = localStorage.getItem(STORAGE_KEY);
    dataSiswa = storedData ? JSON.parse(storedData) : [];
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataSiswa));
}

// --- RENDER TABEL SISWA ---
function renderTabelSiswa() {
    const tableBody = document.querySelector('#tabel-siswa tbody');
    tableBody.innerHTML = ''; // Kosongkan tabel sebelum diisi
    
    dataSiswa.forEach((siswa, index) => {
        const row = tableBody.insertRow();
        
        row.insertCell().textContent = index + 1;
        row.insertCell().textContent = siswa.nama;
        row.insertCell().textContent = siswa.nisn;
        row.insertCell().textContent = siswa.kelas;

        const actionCell = row.insertCell();
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Hapus';
        deleteBtn.onclick = () => hapusSiswa(siswa.nisn);
        actionCell.appendChild(deleteBtn);
    });
}

// --- RENDER STATISTIK DASHBOARD ---
function renderStatistik() {
    const totalSiswa = dataSiswa.length;
    const totalLaki = dataSiswa.filter(s => s.jenis_kelamin === 'Laki-laki').length;
    const totalPerempuan = dataSiswa.filter(s => s.jenis_kelamin === 'Perempuan').length;

    document.getElementById('total-siswa').textContent = totalSiswa;
    document.getElementById('total-laki').textContent = totalLaki;
    document.getElementById('total-perempuan').textContent = totalPerempuan;
}

// --- FUNGSI TAMBAH SISWA ---
document.getElementById('form-siswa').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const newSiswa = {
        nama: document.getElementById('nama').value,
        nisn: document.getElementById('nisn').value,
        kelas: document.getElementById('kelas').value,
        jenis_kelamin: document.getElementById('jenis_kelamin').value
        // Tambahkan properti lain di sini
    };

    // Cek duplikasi NISN (jika perlu)
    const nisnExists = dataSiswa.some(siswa => siswa.nisn === newSiswa.nisn);
    if (nisnExists) {
        alert('NISN sudah terdaftar!');
        return;
    }

    dataSiswa.push(newSiswa);
    saveData();
    alert('Data siswa berhasil ditambahkan!');
    this.reset(); // Kosongkan form
    showPage('data-siswa'); // Pindah ke halaman daftar
});

// --- FUNGSI HAPUS SISWA ---
function hapusSiswa(nisn) {
    if (confirm(`Yakin ingin menghapus siswa dengan NISN ${nisn}?`)) {
        dataSiswa = dataSiswa.filter(siswa => siswa.nisn !== nisn);
        saveData();
        renderTabelSiswa(); // Muat ulang tabel setelah penghapusan
        renderStatistik(); // Muat ulang statistik
        alert('Data berhasil dihapus.');
    }
}

// --- INISIALISASI ---
document.addEventListener('DOMContentLoaded', () => {
    loadData(); // Muat data dari Local Storage saat aplikasi dibuka
    showPage('dashboard-ringkasan'); // Tampilkan halaman dashboard saat pertama kali
});