
const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

const monthlyPrices = [199, 499, 999];
const yearlyPrices = [1910, 4790, 9590];

billingToggle.addEventListener("change", function() {

    prices.forEach(function(price, index) {

        if (billingToggle.checked) {

            price.innerHTML =
                "₹" + yearlyPrices[index] + " <span>/ year</span>";

        } else {

            price.innerHTML =
                "₹" + monthlyPrices[index] + " <span>/ month</span>";

        }

    });

});
