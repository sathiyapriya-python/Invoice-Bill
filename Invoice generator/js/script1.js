 window.onload = function () {
      const data = JSON.parse(localStorage.getItem("invoiceData"));
      if (!data) {
        alert("No invoice data found!");
        return;
      }

      document.getElementById("billName").innerText = data.name;
      document.getElementById("billAddress").innerText = `${data.address}, ${data.city} - ${data.pincode}`;
      document.getElementById("billPhone").innerText = data.phone;
      document.getElementById("billEmail").innerText = data.email;
      document.getElementById("invoiceDate").innerText = data.invoiceDate;
      document.getElementById("dueDate").innerText = data.dueDate;
      document.getElementById("paymentMethod").innerText = data.payment;

      let rows = "";
      let subtotal = 0;
      let totalGst = 0;

      data.products.forEach((p, index) => {
        let amount = p.quantity * p.price;
        let gstAmount = (amount * p.gst) / 100;
        subtotal += amount;
        totalGst += gstAmount;

        rows += `
          <tr>
            <td>${index + 1}</td>
            <td>${p.productName}</td>
            <td>${p.quantity}</td>
            <td>${p.price.toFixed(2)}</td>
            <td>${p.gst}%</td>
            <td>${(amount + gstAmount).toFixed(2)}</td>
          </tr>
        `;
      });

      document.getElementById("productRows").innerHTML = rows;
      document.getElementById("subtotal").innerText = subtotal.toFixed(2);
      document.getElementById("gst").innerText = totalGst.toFixed(2);
      document.getElementById("grandTotal").innerText = "₹" + (subtotal + totalGst).toFixed(2);
    };

    function downloadPDF() {
      const element = document.getElementById("invoice");
      html2pdf().from(element).save("Invoice.pdf");
    }