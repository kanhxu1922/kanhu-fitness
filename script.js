function scrollToForm() {
    document.getElementById("join-form").scrollIntoView({
        behavior: "smooth"
    });
}

function calculateBMI() {
    let h = document.getElementById("height").value;
    let w = document.getElementById("weight").value;

    if(h === "" || w === "") {
        alert("Enter values");
        return;
    }

    let bmi = w / ((h/100)*(h/100));
    bmi = bmi.toFixed(2);

    document.getElementById("result").innerText = "BMI: " + bmi;
}

function submitForm(e) {
    e.preventDefault();
    alert("Application Submitted ");
}