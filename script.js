// スクロールに合わせて要素をフェードインさせる（COOの規律ある実装）
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.hb-section').forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
});