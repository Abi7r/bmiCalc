function bmi() {
  const heightInput = document.getElementById("height");
  const weightInput = document.getElementById("weight");
  const weight = weightInput.value;
  const height = heightInput.value / 100;
  const bmi = weight / (height * height);
  const bmiRounded = Math.round(bmi * 10) / 10;
  const gender = document.querySelector("input[name=gender]:checked").value;
  let category = "";
  let categoryClass = "";
  console.log(gender);

  if (bmiRounded < 18.5) {
    category = "Underweight";
    categoryClass = "alert alert-warning";
  } else if (bmiRounded >= 18.5 && bmiRounded < 24.9) {
    category = "Healthy weight";
    categoryClass = "alert alert-success";
  } else if (bmiRounded >= 25 && bmiRounded < 29.9) {
    category = "Overweight";
    categoryClass = "alert alert-warning";
  } else {
    category = "Obese";
    categoryClass = "alert alert-danger";
  }
  let note = "";
  if (gender == "male") {
    note = "Note : Men typically have  higher muscle mass ";
  } else {
    note = "Note : Women naturally have a higher body fat percentage ";
  }
  result = document.getElementById("result");
  result.innerHTML = `<div class='alert alert-light border'>
  <h4>Your BMI Results</h4>
  <p>Your BMI is ${bmiRounded}/kg</p>
  <p class='${categoryClass}'><strong>Category:${category} </strong> </p>
  <p class='text-muted'>${note}</p>
  </div>`;
}
