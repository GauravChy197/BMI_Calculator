function calculateBmi() {
    let suggestion = document.getElementById("suggestion");
    let div = document.querySelector(".card");
    let weight = Number(document.getElementById("Weight").value);
    let height = Number(document.getElementById("height").value);
    if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
        alert("Please enter valid positive numbers");
        return;
    }
    let p = document.getElementById("result")
    let meter = height * 0.3048;
    let total = (weight / (meter * meter)).toFixed(2);
    p.textContent = "BMI = " + total;

    if (total < 18.5) {
        suggestion.textContent = "Underweight"
    } else if (total >= 18.5 && total <= 24.9) {
        suggestion.textContent = "Normal ✅";
    } else if (total > 25 && total < 29.9) {
        suggestion.textContent = "Overweight";
    } else {
        suggestion.textContent = "Obese";
    }

}