function calculateAgeInMonths(age) {
    return Number(age) * 12;
}
function display(event) {
    if (event) {
        event.preventDefault();
    }

    const nameInput = document.getElementById("name");
    const ageInput = document.getElementById("age");
if (!nameInput.checkValidity() || !ageInput.checkValidity()) {
        nameInput.reportValidity();
        ageInput.reportValidity();
        return;
    }
const name = nameInput.value.trim();
    const age = Number(ageInput.value);

    if (name === "" || Number.isNaN(age)) {
        return;
    }
localStorage.setItem("name", name);
    localStorage.setItem("age", String(age));

    const savedName = localStorage.getItem("name") || name;
    const savedAge = Number(localStorage.getItem("age"));
    const ageInMonths = calculateAgeInMonths(savedAge);
document.getElementById("greeting").textContent = `Hello, ${savedName}! Welcome to your personalized page.`;
document.getElementById("monthsDisplay").textContent = `Your age in months is ${ageInMonths} months.`;
const accessEl = document.getElementById("accessMessage");
    if (savedAge > 18) {
        accessEl.textContent = `${savedName} (age ${savedAge}): You can access adult content.`;
    } else {
        accessEl.textContent = `${savedName} (age ${savedAge}): You are too young for adult content.`;
    }
const messageContainer = document.getElementById("message");
    messageContainer.innerHTML = "";
    const quote = "Keep building, keep learning, and stay consistent.";

    for (let i = 1; i <= 5; i++) {
        const quoteLine = document.createElement("p");
        quoteLine.textContent = `${i}. ${quote} — ${savedName}`;
        messageContainer.appendChild(quoteLine);
    }
}
document.getElementById("profileForm").addEventListener("submit", display);
window.addEventListener("DOMContentLoaded", () => {
    const savedName = localStorage.getItem("name");
    const savedAge = localStorage.getItem("age");

    if (savedName) {
        document.getElementById("name").value = savedName;
    }
    if (savedAge !== null && savedAge !== "") {
        document.getElementById("age").value = savedAge;
    }

    if (savedName && savedAge !== null && savedAge !== "") {
        display();
    }
});