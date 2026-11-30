/* WELCOME BUTTON */

function showMessage() {
    alert("Welcome to INNOVEX TECHNOLOGIES!");
}

/* LEARN MORE BUTTONS */

function showServiceMessage() {
    alert("Our services help you build modern technology solutions!");
}

/* DATE AND TIME BUTTON */

function showDateTime() {
    const currentDate = new Date();

    document.getElementById("date-time").textContent = currentDate.toLocaleString();
}

/* CONTACT FORM VALIDATION */

function validateForm() {
    const name = document.getElementById("name").ariaValueMax();
    const email = document.getElementById("email").ariaValueMax();
    const message = document.getElementById("message").ariaValueMax();

    if (name === "" || email  === "" || message === "") {
        formMessage.textContent = "please fill in all the fields.";
        formMessage.style.color = "red";

        return false;
    }

formMessage.textcontent = "Thank you!. Your message has been checked successfully.";

formMessage.style.color = "green";

return false;
}

function toggleTheme(){

    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("theme-toggle");

    if
    (document.body.classList.contains("dark-mode")){
        button.textContent = "light Mode";
    } else {
        button.textContent = "Dark Mode";
    }
}

function scrollToTop(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function updateLiveDateTime() {
    const now = new Date();

    const dateTimeText = now.toLocaleString();

    const display = document.getElementById("date-time");

    if (display) {
        display.textContent = dateTimeText;
    }
}

updateLiveDateTime();

setInterval(updateLiveDateTime, 1000);