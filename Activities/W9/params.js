const products = [
  { id: 1, name: "Product 1", price: 3, image: "https://placehold.co/300" },
  { id: 2, name: "Product 2", price: 5, image: "https://placehold.co/300" },
  { id: 3, name: "Product 3", price: 1, image: "https://placehold.co/300" }
];

function getParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}

function productTemplate(product) {
  return `<section class="product">
    <img src="${product.image}" alt="${product.name}">
    <div class="product__details">
      <h2>${product.name}</h2>
      <p>Price: $${product.price}</p>
    </div>
  </section>`;
}

function output(selector, markup) {
  document.querySelector(selector).insertAdjacentHTML("beforeend", markup);
}

function getProductDetails() {
  const id = getParam("productId");
  const product = products.find((p) => p.id === Number(id));
  if (product) {
    output("main", productTemplate(product));
  } else {
    output("main", "<p>Sorry, that product was not found.</p>");
  }
}

getProductDetails();
