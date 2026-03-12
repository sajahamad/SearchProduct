const searchInput = document.getElementById("search");
const dropdown = document.getElementById("dropdown");

async function searchProduct() {
  const query = searchInput.value.trim();

  if (query === "") {
    dropdown.style.display = "none";
    dropdown.innerHTML = "";
    return;
  }

  try {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${query}`,
    );
    const data = await response.json();

    dropdown.innerHTML = "";

    if (data.products.length > 0) {
      data.products.forEach((product) => {
        const item = document.createElement("div");
        item.classList.add("item");
        item.textContent = product.title;

        item.addEventListener("click", () => {
          searchInput.value = product.title;
          dropdown.style.display = "none";
        });

        dropdown.appendChild(item);
      });

      dropdown.style.display = "block";
    } else {
      dropdown.innerHTML = `<div class="item">No results found</div>`;
      dropdown.style.display = "block";
    }
  } catch (error) {
    dropdown.innerHTML = `<div class="item">Error fetching data</div>`;
    dropdown.style.display = "block";
  }
}
