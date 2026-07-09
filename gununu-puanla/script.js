let chart;
let calendar;
let miniChart;

// KAYDET
function saveDay() {
    let mood = document.getElementById("mood").value;
    let score = document.getElementById("score").value;

    if (!score) {
        alert("puan gir!");
        return;
    }

    let data = JSON.parse(localStorage.getItem("days")) || [];

    let today = new Date().toLocaleDateString("tr-TR");

    data.push({
        date: today,
        mood: mood,
        score: Number(score)
    });

    localStorage.setItem("days", JSON.stringify(data));

    showDays();
    drawChart();
    loadCalendar();
}

// SİL
function deleteDay(index) {
    let data = JSON.parse(localStorage.getItem("days")) || [];

    data.splice(index, 1);

    localStorage.setItem("days", JSON.stringify(data));

    showDays();
    drawChart();
    loadCalendar();
}

// LİSTE
function showDays() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let data = JSON.parse(localStorage.getItem("days")) || [];

    data.forEach((day, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${day.date} - ${day.mood} - ${day.score}/10
            <button onclick="deleteDay(${index})">❌</button>
        `;

        list.appendChild(li);
    });
}

// ANA GRAFİK
function drawChart() {
    let data = JSON.parse(localStorage.getItem("days")) || [];

    let labels = data.map(d => d.date);
    let scores = data.map(d => d.score);

    const ctx = document.getElementById("chart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Günlük Puan",
                data: scores
            }]
        }
    });
}

// TARİH FORMAT
function formatDate(dateStr) {
    let parts = dateStr.split(".");
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

// TAKVİM
function loadCalendar() {
    let data = JSON.parse(localStorage.getItem("days")) || [];

    let events = data.map(day => {
        let color = "gray";
        if (day.score >= 7) color = "green";
        else if (day.score <= 4) color = "red";

        return {
            title: `${day.mood} ${day.score}/10`,
            start: formatDate(day.date),
            backgroundColor: color
        };
    });

    let el = document.getElementById("calendar");

    if (calendar) calendar.destroy();

    calendar = new FullCalendar.Calendar(el, {
        initialView: "dayGridMonth",
        events: events,
        dateClick: function(info) {
            openPopup(info.dateStr);
        }
    });

    calendar.render();
}

// MİNİ GRAFİK
function drawMiniChart(data) {
    let ctx = document.getElementById("miniChart").getContext("2d");

    if (miniChart) miniChart.destroy();

    miniChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: data.map(d => d.date),
            datasets: [{
                label: "Puan",
                data: data.map(d => d.score)
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// POPUP
function openPopup(date) {
    let data = JSON.parse(localStorage.getItem("days")) || [];
    let selected = data.filter(d => formatDate(d.date) === date);

    let box = document.getElementById("popupData");
    box.innerHTML = "";

    if (selected.length === 0) {
        box.innerHTML = "Kayıt yok";
    } else {
        selected.forEach(d => {
            box.innerHTML += `<p>${d.mood} ${d.score}/10</p>`;
        });
    }

    drawMiniChart(selected);
    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// BAŞLAT
showDays();
drawChart();
loadCalendar();