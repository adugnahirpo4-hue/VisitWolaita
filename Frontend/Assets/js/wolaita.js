// Submit Button
document.getElementById("submitBtn").addEventListener("click", function () {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Please fill in all fields!");
    } else {
        alert("Welcome " + username + "! Your booking has been submitted successfully.");
    }
});


// Back Button
document.getElementById("backButton").addEventListener("click", function () {
    history.back();
});


// Tourist Places
document.getElementById("Damat").addEventListener("click", function () {
    alert("Damot Mountain is one of the most famous tourist attractions in Wolaita.");
});

document.getElementById("University").addEventListener("click", function () {
    alert("Welcome to Wolaita Sodo University!");
});

document.getElementById("Lakes").addEventListener("click", function () {
    alert("Wolaita has beautiful lakes that attract many visitors.");
});