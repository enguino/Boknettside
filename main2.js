lightbutton.onclick = function () {
    document.body.classList.toggle("darkmode");
};

// category for filtering titles

function filterItems() {
    const input = document.getElementById("searchingbar").value.toUpperCase();
    const books = document.querySelectorAll(".book");

    books.forEach(book => {
        const title = book.dataset.title.toUpperCase();
        book.style.display = title.includes(input) ? "" : "none";
    });
}

// CATEGORY FILTERING
const categoryButtons = document.querySelectorAll(".catbtn");

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        const books = document.querySelectorAll(".book");

        books.forEach(book => {
            const category = book.dataset.category;

            if (filter === "all" || category === filter) {
                book.style.display = "";
            } else {
                book.style.display = "none";
            }
        });
    });
});
