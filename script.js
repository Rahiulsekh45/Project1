const dob = document.getElementById("dob");

const calculateBtn = document.getElementById("calculateBtn");

const message = document.getElementById("message");

const result = document.getElementById("result");

const years = document.getElementById("years");

const months = document.getElementById("months");

const days = document.getElementById("days");


calculateBtn.addEventListener("click", function () {

    if (dob.value === "") {

        message.textContent = "Please select your Date of Birth.";

        result.style.display = "none";

        return;
    }


    const birthDate = new Date(dob.value);

    const today = new Date();


    if (birthDate > today) {

        message.textContent = "Date of Birth cannot be in the future.";

        result.style.display = "none";

        return;
    }


    let ageYears = today.getFullYear() - birthDate.getFullYear();

    let ageMonths = today.getMonth() - birthDate.getMonth();

    let ageDays = today.getDate() - birthDate.getDate();


    if (ageDays < 0) {

        ageMonths--;

        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        ageDays += previousMonth.getDate();
    }


    if (ageMonths < 0) {

        ageYears--;

        ageMonths += 12;
    }


    years.textContent = ageYears;

    months.textContent = ageMonths;

    days.textContent = ageDays;


    message.textContent = "";

    result.style.display = "block";

});