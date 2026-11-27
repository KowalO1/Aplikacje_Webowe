const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const tableBody = document.getElementById("tableBody");

let originalProducts = [];

// pobieranie danych
async function fetchProducts() {
  const response = await fetch("https://dummyjson.com/products?limit=30");
  const data = await response.json();
  originalProducts = data.products;
  renderTable(originalProducts);
}

// tworzenie tabeli
function renderTable(products) {
  // usuwam stare elementy
  tableBody.innerHTML = "";

  products.forEach((product) => {
    const tr = document.createElement("tr");

    // zdjecie w kolumnie
    const tdImg = document.createElement("td");
    const img = document.createElement("img");
    img.src = product.thumbnail;
    img.alt = product.title;
    tdImg.appendChild(img);

    // tytul w kolumnie
    const tdTitle = document.createElement("td");
    tdTitle.textContent = product.title;

    // opis w kolumnie
    const tdDesc = document.createElement("td");
    tdDesc.textContent = product.description;

    // dodawanie do wiersza i potem do tabeli
    tr.appendChild(tdImg);
    tr.appendChild(tdTitle);
    tr.appendChild(tdDesc);
    tableBody.appendChild(tr);
  });
}

// funkcje
function updateView() {
  const phrase = searchInput.value.toLowerCase();
  const sortOrder = sortSelect.value;

  // filty
  let result = originalProducts.filter(
    (product) =>
      product.title.toLowerCase().includes(phrase) ||
      product.description.toLowerCase().includes(phrase),
  );

  // sortowanie
  if (sortOrder === "asc") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortOrder === "desc") {
    result.sort((a, b) => b.title.localeCompare(a.title));
  }

  renderTable(result);
}

searchInput.addEventListener("input", updateView);
sortSelect.addEventListener("change", updateView);

// pobieranie po zaladwoaniu skryptu
fetchProducts();
