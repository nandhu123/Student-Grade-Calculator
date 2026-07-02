function calculateGrade() {

    let name = document.getElementById("name").value;
    let marks = parseInt(document.getElementById("marks").value);

    let grade = "";
    let gradeColor = "";
    let status = "";

    if (name === "" || isNaN(marks)) {
        document.getElementById("result").innerHTML = "Please enter all details.";
        return;
    }

    if (marks < 0 || marks > 100) {
        document.getElementById("result").innerHTML = "Marks should be between 0 and 100.";
        return;
    }

    // Grade Calculation
    if (marks >= 90) {
        grade = "A+";
    }
    else if (marks >= 80) {
        grade = "A";
    }
    else if (marks >= 70) {
        grade = "B";
    }
    else if (marks >= 60) {
        grade = "C";
    }
    else if (marks >= 50) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    // Grade Color
    switch (grade) {
        case "A+":
            gradeColor = "#FFD700";
            break;
        case "A":
            gradeColor = "#00FF99";
            break;
        case "B":
            gradeColor = "#00BFFF";
            break;
        case "C":
            gradeColor = "#FFA500";
            break;
        case "D":
            gradeColor = "#FF69B4";
            break;
        default:
            gradeColor = "#FF3B3B";
    }

    // Pass / Fail
    if (marks >= 50) {
        status = "✅ PASS";
    } else {
        status = "❌ FAIL";
    }

    // Glow for A+
    if (grade == "A+") {
        document.querySelector(".container").classList.add("aplus");
    } else {
        document.querySelector(".container").classList.remove("aplus");
    }

    // Display Result
    document.getElementById("result").innerHTML = `
        Student Name : <b>${name}</b><br><br>

        Marks : <b>${marks} / 100</b><br><br>

        Percentage : <b>${marks}%</b><br><br>

        Grade : <span style="font-size:24px;color:${gradeColor};">🏆 ${grade}</span>

        <br><br>

        Status : <b>${status}</b>
    `;
}