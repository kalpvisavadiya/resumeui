// 🔴 BACKEND API URL (YAHI API CALL HOTA HAI)
const API_URL = "http://localhost:8080/api/resume/analyze";

// Analyze Resume button click
function analyze() {
    console.log("Analyze button clicked");

    const fileInput = document.getElementById("resumeFile");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please upload resume first");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    // 🔥 API CALL
    fetch(API_URL, {
        method: "POST",
        body: formData
    })
    .then(response => {
        console.log("API status:", response.status);
        return response.json();
    })
    .then(data => {
        console.log("API response:", data);
        renderResult(data.result); // backend se aaya text
    })
    .catch(error => {
        console.error("API ERROR:", error);
        alert("Backend API call failed");
    });
}

// 🔵 UI Rendering Logic
function renderResult(text) {
    if (!text) {
        alert("No data received from backend");
        return;
    }

    document.getElementById("skills").innerHTML = "";
    document.getElementById("improvements").innerHTML = "";
    document.getElementById("rating").innerText = "";

    // ----- SKILLS -----
    const skillsMatch = text.match(/SKILLS:[\s\S]*?(RATING:)/i);
    if (skillsMatch) {
        skillsMatch[0]
            .replace(/SKILLS:/i, "")
            .replace(/RATING:/i, "")
            .split(/[-•]/)
            .forEach(skill => {
                if (skill.trim()) {
                    document.getElementById("skills")
                        .innerHTML += `<li>${skill.trim()}</li>`;
                }
            });
    }

    // ----- RATING -----
const ratingMatch = text.match(/RATING:[\s\S]*?(IMPROVEMENT|IMPROVEMENTS)/i);

if (ratingMatch) {
    let rating = ratingMatch[0];

    rating = rating
        .replace(/RATING:/i, "")
        .replace(/IMPROVEMENT[S]?:[\s\S]*/i, "")
        .replace(/[^\d/]/g, "")   // sirf number ya 7/10 rakhe
        .trim();

    document.getElementById("rating").innerText = rating;
}


    // ----- IMPROVEMENTS -----
    const improvementMatch = text.match(/IMPROVEMENT[S]?:[\s\S]*/i);
    if (improvementMatch) {
        improvementMatch[0]
            .replace(/IMPROVEMENT[S]?:/i, "")
            .split(/\n|\d+\./)
            .forEach(item => {
                if (item.trim()) {
                    document.getElementById("improvements")
                        .innerHTML += `<li>${item.trim()}</li>`;
                }
            });
    }
}
// 🔵 ATS CHECK API
function checkATS() {
    const file = document.getElementById("resumeFile").files[0];
    const jd = document.getElementById("jobDesc").value;

    if (!file || !jd) {
        alert("Upload resume and enter job description");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("jd", jd);

    fetch("http://localhost:8080/api/resume/ats-check", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => renderATS(data))
    .catch(err => {
        console.error(err);
        alert("ATS check failed");
    });
}

function renderATS(data) {
    const score = data.atsScore;

    document.getElementById("atsScore").innerText = score + "%";
    document.getElementById("atsBar").style.width = score + "%";

    document.getElementById("matched").innerHTML = "";
    data.matchedKeywords.forEach(k => {
        document.getElementById("matched").innerHTML += `<li>${k}</li>`;
    });

    document.getElementById("missing").innerHTML = "";
    data.missingKeywords.forEach(k => {
        document.getElementById("missing").innerHTML += `<li>${k}</li>`;
    });

    document.getElementById("atsSummary").innerText = data.summary;
}

