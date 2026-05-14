document.getElementById("siloForm").addEventListener("submit", function(e) {
  // 1. Prevent the page from refreshing on form submit
  e.preventDefault();

  // 2. Capture input values
  const currentStock = parseFloat(document.getElementById("currentStock").value);
  const newDelivery = parseFloat(document.getElementById("newDelivery").value);
  const capacity = parseFloat(document.getElementById("capacity").value);
  const humidity = parseFloat(document.getElementById("humidity").value);

  // 3. Select display elements
  const grainLevel = document.getElementById("grainLevel");
  const result = document.getElementById("result");

  // 4. Perform calculations
  const totalStock = currentStock + newDelivery;
  let fillPercentage = (totalStock / capacity) * 100;

  // 5. Visual Logic: Cap the visual height at 100%
  let visualHeight = fillPercentage;
  if (visualHeight > 100) {
    visualHeight = 100;
  }

  // Update the height of the golden grain bar
  grainLevel.style.height = visualHeight + "%";

  // 6. Humidity Color Logic
  // If humidity is dangerous (>70%), turn the grain red. 
  // If it's safe, use the theme's gold color.
  if (humidity > 70) {
    grainLevel.style.backgroundColor = "#e63946"; // Danger Red
  } else {
    grainLevel.style.backgroundColor = "#ffb703"; // Grain Gold
  }

  // 7. Generate Result Message
  let statusHTML = `<h3>Total Stock: ${totalStock.toLocaleString()} kg</h3>`;
  
  if (totalStock > capacity) {
    statusHTML += `<h3 style="color: #e63946;">⚠ Warning: Silo Overflow!</h3>`;
    // Brief delay for the alert so the user sees the visual change first
    setTimeout(() => alert("Warning! Silo capacity exceeded."), 100);
  } else {
    statusHTML += `<h3>Silo Fill Level: ${fillPercentage.toFixed(1)}%</h3>`;
  }

  // 8. Add Humidity Warning to the result box
  if (humidity > 70) {
    statusHTML += `<h3 style="color: #e63946;">⚠ High Humidity Detected!</h3>`;
    setTimeout(() => alert("High humidity may damage stored grain."), 150);
  }

  // Update the DOM with the final report
  result.innerHTML = statusHTML;
});