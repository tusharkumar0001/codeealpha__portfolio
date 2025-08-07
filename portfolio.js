
// Dynamic title with fade effect
const titles = ["Frontend Developer", "Web Developer", "Photographer", "Designer"];
let index = 0;
const dynamicTitle = document.getElementById('dynamic-title');
function changeTitle() {
    dynamicTitle.classList.add('fade');
    setTimeout(() => {
        dynamicTitle.textContent = titles[index];
        dynamicTitle.classList.remove('fade');
        index = (index + 1) % titles.length;
    }, 300);
}
setInterval(changeTitle, 3000);

// Smooth scrolling for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        targetElement.scrollIntoView({ behavior: 'smooth' });
    });
});

// Form submission handling
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    this.reset();
});
