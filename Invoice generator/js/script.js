

     const productsDiv = document.getElementById("products");
const addProductBtn = document.getElementById("addProductBtn");

function addProductRow() {
  const div = document.createElement("div");
  div.classList.add("form-row");
  div.innerHTML = `
    <div class="col">
      <label>Product Name <input type="text" class="productName" required></label>
    </div>
    <div class="col">
      <label>Quantity <input type="number" class="quantity" value="1" min="1" required></label>
    </div>
    <div class="col">
      <label>Price per Unit <input type="number" class="price" step="0.01" required></label>
    </div>
    <div class="col">
      <label>GST (%) <input type="number" class="gst" value="18" step="1" required></label>
    </div>
  `;
  productsDiv.appendChild(div);

  // Recalculate when values change
  div.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", updateTotals);
  });
}

addProductBtn.addEventListener("click", addProductRow);

// Add one product row initially
addProductRow();

// Update Totals
function updateTotals() {
  let subtotal = 0, gstAmount = 0, grandTotal = 0;

  document.querySelectorAll("#products .form-row").forEach(row => {
    let qty = parseFloat(row.querySelector(".quantity").value) || 0;
    let price = parseFloat(row.querySelector(".price").value) || 0;
    let gst = parseFloat(row.querySelector(".gst").value) || 0;

    let sub = qty * price;
    let gstVal = sub * (gst / 100);
    let total = sub + gstVal;

    subtotal += sub;
    gstAmount += gstVal;
    grandTotal += total;
  });

  document.getElementById("subtotal").innerText = subtotal.toFixed(2);
  document.getElementById("gstAmount").innerText = gstAmount.toFixed(2);
  document.getElementById("total").innerText = grandTotal.toFixed(2);
}

// Form Submit
document.getElementById("invoiceForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let products = [];
  document.querySelectorAll("#products .form-row").forEach(row => {
    let productName = row.querySelector(".productName").value;
    let quantity = parseFloat(row.querySelector(".quantity").value);
    let price = parseFloat(row.querySelector(".price").value);
    let gst = parseFloat(row.querySelector(".gst").value);

    products.push({ productName, quantity, price, gst });
  });

  const data = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value,
    pincode: document.getElementById("pincode").value,
    payment: document.getElementById("payment").value,
    invoiceDate: document.getElementById("invoiceDate").value,
    dueDate: document.getElementById("dueDate").value,
    products
  };

  // Save and redirect
  localStorage.setItem("invoiceData", JSON.stringify(data));
  window.location.href = "invoice.html";
});


document.addEventListener("DOMContentLoaded", function () {
  const generateBtn = document.getElementById("generateBtn");
  if (generateBtn) {
    generateBtn.addEventListener("click", function () {
      window.location.href = "invoice.html";
    });
  }
});