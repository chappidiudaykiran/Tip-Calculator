const generatebillbutton = document.querySelector(".generate-bill");
const billamount = document.querySelector(".bill-amount");
const discountpercentage = document.querySelector(".discount-percentage");
const tipspercentage = document.querySelector(".tip-percentage");
const noofcustomers = document.querySelector(".no-of-customers");

const totaltippaid = document.querySelector(".total-tip-paid");
const totalamounttopay = document.querySelector(".total-amount-to-pay");
const totaltippercentagevalue = document.querySelector(".tip-value");
const discountpercentagevalue = document.querySelector(".discount-value");
const totalnumberofcustomersvalue = document.querySelector(".no-of-customers-value");
const eachcustomertopay = document.querySelector(".each-customer-to-pay");

// Update slider values in labels live
discountpercentage.addEventListener("input", () => {
  discountpercentagevalue.textContent = discountpercentage.value;
});

tipspercentage.addEventListener("input", () => {
  totaltippercentagevalue.textContent = tipspercentage.value;
});

noofcustomers.addEventListener("input", () => {
  totalnumberofcustomersvalue.textContent = noofcustomers.value;
});

function calculateBill() {
  const billValue = parseFloat(billamount.value) || 0;
  const discountValue = parseFloat(discountpercentage.value) || 0;
  const tipValue = parseFloat(tipspercentage.value) || 0;
  const numCustomers = parseFloat(noofcustomers.value) || 1;

  const billAfterDiscount = billValue - (discountValue * billValue) / 100;
  const tipAmount = (billAfterDiscount * tipValue) / 100;
  const totalBill = billAfterDiscount + tipAmount;
  const perCustomerPay = totalBill / numCustomers;

  totaltippaid.textContent = tipAmount.toFixed(2);
  totalamounttopay.textContent = totalBill.toFixed(2);
  eachcustomertopay.textContent = perCustomerPay.toFixed(2);
}

generatebillbutton.addEventListener("click", calculateBill);
