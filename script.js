// Greeting
window.onload = function () {
    alert("Welcome, Amarjit Panda!");
}

// Form Validation
function validateForm() {
    let name = document.getElementById("name").value;
    let cls = document.getElementById("class").value;
    let msg = document.getElementById("message").value;

    if (name === "" || cls === "" || msg === "") {
        alert("All fields are required!");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}

// Dark Mode Toggle
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Average Calculation
function calculateAverage() {
    let marks = [85, 90, 88];
    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    let avg = sum / marks.length;
    document.getElementById("avg").innerText = "Average Marks: " + avg;
}