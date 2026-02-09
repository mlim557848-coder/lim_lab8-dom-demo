const title = document.getElementById('title');
const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const output = document.getElementById('output');

const description = document.getElementsByName('description');
const button = document.getElementById('btnClick');

button.addEventListener('click', function() {
    button.textContent = 'Clicked!';

    let name = nameInput.value;
    let age = ageInput.value;

    output.innerHTML = "<p style='color:blue;'>Button Clicked!</p>";

    // loose equality check
    if (age == 18) {
        output.innerHTML += "<p style='color:green;'>You are 18 years old.</p>";
    } else {
        output.innerHTML += "<p style='color:orange;'>You are not 18 years old.</p>";
    }

    // strick equality check
    if (age == 18) {
        output.innerHTML += "<p style='color:puprle;'>You are 18 years old! (STRICT)</p>";
    } else {
        output.innerHTML += "<p style='color:darkblue;'>You are not 18 years old (STRICT).</p>";
    }

    if (name !== "") {
        output.innerHTML += "<p style='color:darked;'>Hello, " + name + " I am " + age + "  years old!</p>";
    } else {
        output.innerHTML += "<p style='color:darkred;'>Please enter your name!</p>";
    }
});