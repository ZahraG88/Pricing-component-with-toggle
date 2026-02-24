// const checkboxInput = document.querySelector(".checkbox-input");
// const price = document.querySelectorAll(".price");

// price.forEach((priceSpan) => {
//   const priceBase = parseFloat(priceSpan.textContent);
//   checkboxInput.addEventListener("change", (e) => {
//     if (e.target.checked) {
//       const monthlyPrice = ((priceBase * 100) / 10).toString();
//       priceSpan.textContent = monthlyPrice;
//     } else {
//       priceSpan.textContent = priceBase.toString();
//     }
//   });
// });

//Version 2
const checkboxInput = document.querySelector(".checkbox-input");
const basicPrice = document.querySelector(".basic-price");
const professionalPrice = document.querySelector(".professional-price");
const masterPrice = document.querySelector(".master-price");
let priceAnnually = [199.99, 249.99, 399.99];
let priceMonthly = [19.99, 24.99, 39.99];
let priceDeals = [basicPrice, professionalPrice, masterPrice];

checkboxInput.addEventListener("change", (e) => {
  for (let i = 0; i < 3; i++) {
    if (e.target.checked) {
      priceDeals[i].innerHTML = priceAnnually[i];

      // basicPrice.innerHTML = priceMonthly[0];
      // professionalPrice.innerHTML = priceMonthly[1];
      // masterPrice.innerHTML = priceMonthly[2];
    } else {
      priceDeals[i].innerHTML = priceMonthly[i];
      // basicPrice.innerHTML = priceAnnually[0];
      // professionalPrice.innerHTML = priceAnnually[1];
      // masterPrice.innerHTML = priceAnnually[2];
    }
  }
});
