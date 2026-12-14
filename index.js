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






}