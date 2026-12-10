const words = [
    'Javascript training',
    'Html training',
    'css training',
    'React training',
    'Python training',
    'تاریخ امروز',
    'ترجمه گوگل',
    'دیجی کالا',
    'دیجی پی',
    'اسنپ',
    'اسنپ پی'
]

const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const suggestions = document.querySelector('.suggestions')

function clearSuggestions() {
    suggestions.innerHTML = "";
    form.classList.remove("open");
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const query = input.value.trim();

    if (query === "") {
        return;
    }

    clearSuggestions();
    // window.open("https://www.google.com/search?q=" + encodeURIComponent(query), "_blank");
});

input.addEventListener('input', function () {

    const value = input.value.trim().toLowerCase();

    clearSuggestions();

    if (value === "") {
        return;
    }

    const filteredWords = words.filter(function (word) {
        return word.toLowerCase().includes(value);
    })

    if (filteredWords.length === 0) {
        return;
    }

    form.classList.add("open");

    filteredWords.forEach(function (word) {
        const div = document.createElement('div');
        div.classList.add("item");

        div.textContent = word;

        div.addEventListener('click', function () {
            input.value = word;
            clearSuggestions();
            input.focus();
        })

        suggestions.appendChild(div);
    })
})

document.addEventListener('click', function (event) {
    if (!event.target.closest('.search-box') && !event.target.closest('.suggestions')) {
        clearSuggestions();
    }
})