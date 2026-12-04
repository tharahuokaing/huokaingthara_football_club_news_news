// Toggle Language Functionality between English and Khmer
let currentLang = 'en';

function toggleLanguage() {
    const enElements = document.querySelectorAll('.en-text');
    const khElements = document.querySelectorAll('.kh-text');
    const langBtn = document.getElementById('lang-btn');

    if (currentLang === 'en') {
        enElements.forEach(el => el.style.display = 'none');
        khElements.forEach(el => el.style.display = 'inline-block');
        langBtn.innerHTML = '🇬🇧 English';
        document.documentElement.lang = 'km';
        currentLang = 'kh';
    } else {
        enElements.forEach(el => el.style.display = 'inline-block');
        khElements.forEach(el => el.style.display = 'none');
        langBtn.innerHTML = '🇰🇭 ខ្មែរ';
        document.documentElement.lang = 'en';
        currentLang = 'en';
    }
}

// Filter Club News Articles by Category
function filterArticles(category, clickedBtn) {
    const cards = document.querySelectorAll('.article-card');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => btn.classList.remove('active'));
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }

    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}
