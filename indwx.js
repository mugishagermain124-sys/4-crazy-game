// script.js
document.getElementById("siloForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let currentStock = parseFloat(document.getElementById("currentStock").value);
  let newDelivery = parseFloat(document.getElementById("newDelivery").value);
  let capacity = parseFloat(document.getElementById("capacity").value);
  let humidity = parseFloat(document.getElementById("humidity").value);

  let totalStock = currentStock + newDelivery;

  let grainLevel = document.getElementById("grainLevel");
  let result = document.getElementById("result");

  // Calculate fill percentage
  let fillPercentage = (totalStock / capacity) * 100;

  // Prevent visual overflow beyond container
  if (fillPercentage > 100) {
    fillPercentage = 100;
  }

  grainLevel.style.height = fillPercentage + "%";

  // Humidity color change
  if (humidity > 70) {
    grainLevel.style.background = "red";
  } else {
    grainLevel.style.background = "goldenrod";
  }

  // Overflow warning
  if (totalStock > capacity) {
    result.innerHTML = `
      <h3>Total Stock: ${totalStock.toFixed(0)} kg</h3>
      <h3 style="color:red;">⚠ Warning: Silo Overflow!</h3>
    `;
    alert("Warning! Silo capacity exceeded.");
  } else {
    result.innerHTML = `
      <h3>Total Stock: ${totalStock.toFixed(0)} kg</h3>
      <h3>Silo Fill Level: ${fillPercentage.toFixed(0)}%</h3>
    `;
  }

  // Humidity warning
  if (humidity > 70) {
    result.innerHTML += <h3 style="color:red;">⚠ High Humidity Detected!</h3>;
    alert("High humidity may damage stored grain.");
  }
});