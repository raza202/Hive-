const products = [
  { name: "Camden Oversized Tee", price: 32, drop: "Drop 01" },
  { name: "Shoreditch Mono Shirt", price: 35, drop: "Drop 01" },
  { name: "Manchester Block Print", price: 30, drop: "Drop 02" },
  { name: "Bristol Fade Graphic", price: 34, drop: "Drop 02" }
];

const catalog = document.getElementById("catalog");
const preview = document.getElementById("preview");

catalog.innerHTML = products
  .map(
    (p) => `
      <article class="card">
        <small>${p.drop}</small>
        <h3>${p.name}</h3>
        <p class="price">£${p.price}</p>
        <p>100% organic cotton • limited stock</p>
      </article>`
  )
  .join("");

function updatePreview() {
  const fit = document.getElementById("fit").value;
  const color = document.getElementById("color").value;
  const print = document.getElementById("print").value;
  preview.textContent = `Your build: ${fit} fit, ${color}, ${print}. Perfect for weekend streetwear.`;
}

["fit", "color", "print"].forEach((id) => {
  document.getElementById(id).addEventListener("change", updatePreview);
});

updatePreview();

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
