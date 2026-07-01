const form = document.getElementById("bmiForm");
const resultCard = document.getElementById("resultCard");
const container = document.getElementById("mainContainer");

const chartBtn = document.getElementById("chartBtn");
const closeChart = document.getElementById("closeChart");
const chartPanel = document.getElementById("chartPanel");

// SUBMIT
form.addEventListener("submit", function(e) {
  e.preventDefault();

  // ✅ LOOP: validate all fields
  const fields = ["name", "age", "sex", "weight", "height"];
  let values = {};

  for (let id of fields) {
    let value = document.getElementById(id).value.trim();
    values[id] = value;

    if (value === "") {
      alert("Please fill all fields properly.");
      return;
    }
  }

  const weight = parseFloat(values.weight);
  const height = parseFloat(values.height) / 100;

  // ✅ IF-ELSE validation
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    alert("Invalid weight or height.");
    return;
  }

  const bmi = (weight / (height * height)).toFixed(1);

  let category, color, message;

  // ✅ SWITCH-CASE
  switch (true) {
    case bmi < 18.5:
      category = "Underweight";
      color = "#5DADE2";
      message = "Increase calorie intake with balanced meals.";
      break;

    case bmi < 25:
      category = "Normal";
      color = "#58D68D";
      message = "Maintain your healthy lifestyle.";
      break;

    case bmi < 30:
      category = "Overweight";
      color = "#F5B041";
      message = "Exercise regularly and watch your diet.";
      break;

    default:
      category = "Obese";
      color = "#EC7063";
      message = "Consult a healthcare professional.";
  }

  container.classList.add("active");

  resultCard.classList.remove("hidden");
  resultCard.style.background = color;

  resultCard.innerHTML = `
    <h2>Your BMI</h2>
    <div class="bmi-value">${bmi}</div>
    <div class="category">${category}</div>
    <p>${message}</p>
  `;

  // ✅ SEND DATA TO GOOGLE SHEETS
  recordSubmission({
    name: values.name,
    age: values.age,
    sex: values.sex,
    weight: weight,
    heightCm: values.height,
    bmi: bmi,
    category: category
  });
});


// RESET
form.addEventListener("reset", () => {
  setTimeout(() => {
    container.classList.remove("active");
    resultCard.classList.add("hidden");
    resultCard.innerHTML = "";
  }, 50);
});


// CHART NAVIGATION
chartBtn.onclick = () => chartPanel.classList.add("active");
closeChart.onclick = () => chartPanel.classList.remove("active");


// ✅ GOOGLE SHEETS FUNCTION
function recordSubmission(data) {
  fetch("https://script.google.com/macros/s/AKfycbz1Gwt8vAvJUnTpTGIerDNyfN9_WFIIjPuppRA8ahx4PyEgpccO0-0Bf2TICO47Ih-C/exec", {
    method: "POST",
    body: JSON.stringify(data)
  })
  .then(() => console.log("Saved to Google Sheets"))
  .catch(err => console.error("Error:", err));
}