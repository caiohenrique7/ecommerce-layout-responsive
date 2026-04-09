const btn = document.querySelector('.filter');
const aside = document.querySelector('.aside');
const closeFilter = document.querySelector('.close-filter');
const filterItems = document.querySelectorAll('.filter-items');

btn.addEventListener('click', () => {
    aside.classList.toggle('hidden')
})

closeFilter.addEventListener('click', () => {
    aside.classList.toggle('hidden')
})

filterItems.forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('filter-selected');
    });
});

