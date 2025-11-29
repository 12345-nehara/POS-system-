
const sidebar = document.querySelector(".sidebar-categories");
const toggleSidebarBtn = document.getElementById("toggleSidebar");

toggleSidebarBtn.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
});


const darkModeBtn = document.getElementById("darkModeToggle");

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}


function filterProducts(category) {
    const items = document.querySelectorAll(".category-item");

    // highlight selected category
    items.forEach(item => item.classList.remove("active"));
    document.querySelector(`.category-item[data-category="${category}"]`)?.classList.add("active");

    // custom event dispatch (for future product list integration)
    const event = new CustomEvent("filterProducts", {
        detail: { category }
    });
    document.dispatchEvent(event);
}

/* Log for testing */
document.addEventListener("filterProducts", e => {
    console.log("Filtering products by category:", e.detail.category);
});


const searchBar = document.querySelector("input[placeholder='Search...']");

searchBar.addEventListener("input", () => {
    const query = searchBar.value.toLowerCase();
    console.log("Search query:", query);

    // future integration to filter actual products
});
