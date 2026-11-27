document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".container");
    
    // Menambahkan class 'tampil' sedikit setelah halaman dimuat untuk memicu animasi CSS
    setTimeout(() => {
        container.classList.add("tampil");
    }, 100);
});