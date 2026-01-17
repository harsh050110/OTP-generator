let generatedOTP = "";

function generateOTP() {
    generatedOTP = "";

    for (let i = 0; i < 6; i++) {
        generatedOTP += Math.floor(Math.random() * 10);
    }

    document.getElementById("otp").innerText =
        "Generated OTP: " + generatedOTP;
}

function verifyOTP() {
    let userOTP = document.getElementById("verifyOTP").value;

    if (generatedOTP === "") {
        alert("OTP expired!");
        return;
    }

    if (userOTP === generatedOTP) {
        alert("Congratulations! Your OTP is verified successfully.");
    } else {
        alert("Invalid OTP! Please try again.");
    }
}
