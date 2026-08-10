document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const submitBtn = document.getElementById("submitBtn");
    const backButton = document.getElementById("backButton");
    const damat = document.getElementById("Damat");
    const university = document.getElementById("University");
    const lakes = document.getElementById("Lakes");
    const messageBox = document.getElementById("formMessage");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const username = document.getElementById("username")?.value || "";
            const password = document.getElementById("password")?.value || "";

            if (username === "" || password === "") {
                if (messageBox) {
                    messageBox.textContent = "Please fill in all fields!";
                    messageBox.style.color = "#b91c1c";
                    messageBox.style.background = "#fef2f2";
                    messageBox.style.display = "block";
                } else {
                    alert("Please fill in all fields!");
                }
                return;
            }

            fetch("http://localhost:8000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, password })
            })
                .then(async (response) => {
                    const data = await response.json();
                    if (!response.ok) {
                        throw new Error(data.message || "Request failed");
                    }

                    if (messageBox) {
                        messageBox.textContent = data.message;
                        messageBox.style.color = "#0f766e";
                        messageBox.style.background = "#ecfeff";
                        messageBox.style.display = "block";
                    } else {
                        alert(data.message);
                    }
                })
                .catch((error) => {
                    if (messageBox) {
                        messageBox.textContent = error.message;
                        messageBox.style.color = "#b91c1c";
                        messageBox.style.background = "#fef2f2";
                        messageBox.style.display = "block";
                    } else {
                        alert(error.message);
                    }
                });
        });
    }

    if (backButton) {
        backButton.addEventListener("click", function () {
            history.back();
        });
    }

    if (damat) {
        damat.addEventListener("click", function () {
            alert("Damot Mountain is one of the most famous tourist attractions in Wolaita.");
        });
    }

    if (university) {
        university.addEventListener("click", function () {
            alert("Welcome to Wolaita Sodo University!");
        });
    }

    if (lakes) {
        lakes.addEventListener("click", function () {
            alert("Wolaita has beautiful lakes that attract many visitors.");
        });
    }
});