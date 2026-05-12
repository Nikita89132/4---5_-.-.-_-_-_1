
const themeBtn = document.querySelector('.theme-btn');

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if(document.body.classList.contains('dark')) {
        themeBtn.textContent = '☀️';
    } else {
        themeBtn.textContent = '🌙';
    }
});

const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const height = window.innerHeight;

    reveals.forEach(item => {
        const top = item.getBoundingClientRect().top;

        if(top < height - 100) {
            item.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();
