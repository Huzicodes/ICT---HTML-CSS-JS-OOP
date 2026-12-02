function register() {
    let applicant_name = document.getElementById("name").value;
    let gender_in = document.querySelector('input[name="gender"]:checked');
    let program = document.getElementById("program").value;
    
    let gender = gender_in ? gender_in.value : "Not Specified";

    document.getElementById("result").innerText = applicant_name + " is registered in " + program + " program (" + gender + ")";
}

function gotoresgister() {
    let screen1 = document.getElementById("home");
    let screen2 = document.getElementById("register");
    let navbar = document.getElementById("navbar");

    screen1.style.display = "none";
    screen2.style.display = "flex";
    navbar.style.display = "none";
}

function goback() {
    let screen1 = document.getElementById("home");
    let screen2 = document.getElementById("register");
    let navbar = document.getElementById("navbar");

    screen1.style.display = "flex";
    screen2.style.display = "none";
    navbar.style.display = "flex";
}