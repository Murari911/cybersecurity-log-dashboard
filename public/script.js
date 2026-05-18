const form = document.getElementById("logForm");
const logsDiv = document.getElementById("logs");

let chart;

async function fetchLogs() {

    const res = await fetch("/api/logs");
    const logs = await res.json();

    logsDiv.innerHTML = "";

    let low = 0;
    let medium = 0;
    let high = 0;

    logs.forEach(log => {

        if (log.severity === "Low") low++;
        if (log.severity === "Medium") medium++;
        if (log.severity === "High") high++;

        logsDiv.innerHTML += `
            <div class="log-card">
                <h3>${log.attackType}</h3>
                <p><strong>IP:</strong> ${log.ipAddress}</p>
                <p><strong>Severity:</strong> ${log.severity}</p>
                <p><strong>Status:</strong> ${log.status}</p>
            </div>
        `;
    });

    renderChart(low, medium, high);
}

function renderChart(low, medium, high) {

    const ctx = document.getElementById("severityChart");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Low", "Medium", "High"],
            datasets: [{
                label: "Attack Severity",
                data: [low, medium, high]
            }]
        }
    });
}

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const logData = {
        ipAddress: document.getElementById("ip").value,
        attackType: document.getElementById("attack").value,
        severity: document.getElementById("severity").value,
        status: "Open"
    };

    await fetch("/api/logs", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(logData)
    });

    form.reset();

    fetchLogs();
});

fetchLogs();