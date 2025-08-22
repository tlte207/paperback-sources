// === MangaLeekArabic.js ===
const MangaLeekArabic = {
    id: 'mangaleek-ar',
    name: 'MangaLeek AR',
    baseUrl: 'https://mangaleek.com', // رابط الموقع العربي أو النسخة العربية
    lang: 'ar',

    // جلب قائمة المانغا
    async getMangaList(page = 1) {
        const url = `${this.baseUrl}/manga/page/${page}`;
        const response = await fetch(url);
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const mangas = [];
        doc.querySelectorAll('.manga-item').forEach(item => {
            mangas.push({
                id: item.querySelector('a').getAttribute('href'),
                title: item.querySelector('.manga-title').innerText,
                cover: item.querySelector('img').src
            });
        });
        return mangas;
    },

    // جلب تفاصيل المانغا
    async getMangaDetails(mangaId) {
        const url = mangaId;
        const response = await fetch(url);
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const chapters = [];
        doc.querySelectorAll('.chapter-item a').forEach(chap => {
            chapters.push({
                id: chap.getAttribute('href'),
                title: chap.innerText
            });
        });
        return {
            title: doc.querySelector('.manga-title').innerText,
            cover: doc.querySelector('.manga-cover img').src,
            description: doc.querySelector('.manga-synopsis').innerText,
            chapters
        };
    },

    // جلب صفحات الفصل
    async getChapterPages(chapterId) {
        const url = chapterId;
        const response = await fetch(url);
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const pages = [];
        doc.querySelectorAll('.chapter-content img').forEach(img => {
            pages.push(img.src);
        });
        return pages;
    }
};

// للتصدير في Paperback
export default MangaLeekArabic;