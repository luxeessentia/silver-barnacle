document.getElementById('trackOrderForm')?.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('orderStatus').innerText = "Your order is being processed. Estimated delivery: 3-5 days.";
});

document.getElementById('returnForm')?.addEventListener('submit', e => {
  e.preventDefault();
  alert('Return request submitted. We will email you shortly.');
});
