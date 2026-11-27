
function checkPrompt() {

    const prompt = document.getElementById("promptInput").value;

    const error = document.getElementById("errorMessage");

    if (prompt.trim() === "") {
        error.innerText = "Please enter a prompt!";
        return;
    }

    error.innerText = "";

    const components = [
        {
            name: "Role",
            keywords: ["You are", "Act as", "Role:"],
            suggestion: "Add a Role. Example: You are an expert teacher."
        },
        {
            name: "Task",
            keywords: ["Explain", "Write", "Create", "Generate", "Task:"],
            suggestion: "Add a Task. Example: Explain Python programming."
        },
        {
            name: "Context",
            keywords: ["Context:", "Background:", "For beginners"],
            suggestion: "Add Context to explain the background of your task."
        },
        {
            name: "Constraints",
            keywords: ["Do not", "Avoid", "Must", "Constraints:", "Limit"],
            suggestion: "Add Constraints. Example: Use simple English."
        },
        {
            name: "Output Format",
            keywords: ["Format:", "Bullet points", "Table", "JSON", "Markdown"],
            suggestion: "Specify an Output Format. Example: Use bullet points."
        }
    ];

    let score = 0;
    let resultsHTML = "";
    let suggestionsHTML = "";

    components.forEach(function(component) {

        let found = component.keywords.some(function(keyword) {
            return prompt.includes(keyword);
        });

        if (found) {
            score += 20;

            resultsHTML += `
                <div class="component">
                    <span>${component.name}</span>
                    <span class="detected">✔ Detected</span>
                </div>
            `;
        } else {

            resultsHTML += `
                <div class="component">
                    <span>${component.name}</span>
                    <span class="missing">✘ Missing</span>
                </div>
            `;

            suggestionsHTML += `
                <li>${component.suggestion}</li>
            `;
        }

    });

    let rating = "";

    if (score === 100) {
        rating = "Excellent";
    } else if (score === 80) {
        rating = "Very Good";
    } else if (score === 60) {
        rating = "Good";
    } else if (score === 40) {
        rating = "Average";
    } else {
        rating = "Needs Improvement";
    }

    document.getElementById("score").innerText =
        score + " / 100";

    document.getElementById("rating").innerText =
        rating;

    document.getElementById("componentResults").innerHTML =
        resultsHTML;

    document.getElementById("suggestions").innerHTML =
        suggestionsHTML || "<li>Great! All components are present.</li>";

    document.getElementById("progressBar").style.width =
        score + "%";
}


function loadSample() {

    document.getElementById("promptInput").value =
        `You are an expert programming teacher.

Explain Python programming for beginners.

Context: The students have basic computer knowledge.

Constraints: Use simple English and do not use difficult words.

Format: Present the answer using bullet points and examples.`;

    checkPrompt();
}


function clearAll() {

    document.getElementById("promptInput").value = "";

    document.getElementById("score").innerText = "0 / 100";

    document.getElementById("rating").innerText = "Your Rating";

    document.getElementById("progressBar").style.width = "0%";

    document.getElementById("componentResults").innerHTML = "";

    document.getElementById("suggestions").innerHTML = "";

    document.getElementById("errorMessage").innerText = "";
}
