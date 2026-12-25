
async function analyzeComplaint() {
    const complaint = document.getElementById("complaint").value.trim();
    const button = document.getElementById("analyzeBtn");
    const resultDiv = document.getElementById("result");
    const errorDiv = document.getElementById("errorMessage");

    errorDiv.textContent = "";

    if (!complaint) {
        errorDiv.textContent = "Please enter a complaint first.";
        return;
    }

    button.disabled = true;
    button.textContent = "Analyzing...";

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: complaint
            })
        });

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        const data = await response.json();

const analysis = data.analysis;

resultDiv.classList.remove("hidden");

document.getElementById("category").textContent =
    analysis.category || "Not available";

document.getElementById("sentiment").textContent =
    analysis.sentiment || "Not available";

document.getElementById("priority").textContent =
    analysis.priority || "Not available";

document.getElementById("action").textContent =
    analysis.suggested_action || "Not available";

document.getElementById("reply").textContent =
    analysis.reply || "Not available";
    await loadHistory();
    } catch (error) {
        errorDiv.textContent = "Error: " + error.message;
    } finally {
        button.disabled = false;
    button.textContent = "✨ Analyze Complaint";

    }
}

async function loadHistory() {
    const historyList = document.getElementById("historyList");

    try {
        const response = await fetch("/history");

        if (!response.ok) {
            throw new Error("Unable to load history");
        }

        const complaints = await response.json();

        historyList.innerHTML = "";

        if (complaints.length === 0) {
            historyList.textContent = "No complaints analyzed yet.";
            return;
        }

        complaints.forEach(item => {
            const card = document.createElement("div");
            card.className = "history-card";

            const message = document.createElement("p");
            message.textContent = "Complaint: " + item.message;

            const category = document.createElement("p");
            category.textContent = "Category: " + item.category;

            const sentiment = document.createElement("p");
            sentiment.textContent = "Sentiment: " + item.sentiment;

            const priority = document.createElement("p");
            priority.textContent = "Priority: " + item.priority;

            card.append(message, category, sentiment, priority);
            historyList.appendChild(card);
        });

    } catch (error) {
        historyList.textContent = "Unable to load complaint history.";
        console.error(error);
    }
}

loadHistory();
document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const targetId = this.getAttribute("href").substring(1);

        document.querySelectorAll(".panel").forEach(panel => {
            panel.classList.remove("active");
        });

        const targetPanel = document.getElementById(targetId);

        if (targetPanel) {
            targetPanel.classList.add("active");
        }
    });
});