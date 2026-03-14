
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
document.body.classList.toggle("dark-mode");

localStorage.setItem(
"theme",
document.body.classList.contains("dark-mode") ? "dark" : "light"
);
});

if (localStorage.getItem("theme") === "dark") {
document.body.classList.add("dark-mode");
}

const dashboardData = {
totalUsers: 1200,
totalSales: 350,
totalRevenue: 15000,
monthlySales: [
{ month: "Jan", sales: 30, revenue: 4000 },
{ month: "Feb", sales: 25, revenue: 3500 },
{ month: "Mar", sales: 40, revenue: 4500 },
{ month: "Apr", sales: 50, revenue: 5000 }
]
};

document.getElementById("totalUsers").textContent = dashboardData.totalUsers;
document.getElementById("totalSales").textContent = dashboardData.totalSales;
document.getElementById("totalRevenue").textContent = "$" + dashboardData.totalRevenue;

const months = dashboardData.monthlySales.map(i => i.month);
const salesData = dashboardData.monthlySales.map(i => i.sales);
const revenueData = dashboardData.monthlySales.map(i => i.revenue);

new Chart(document.getElementById("salesChart"), {
type: "bar",
data: {
labels: months,
datasets: [{
label: "Sales",
data: salesData,
backgroundColor: "#1e88e5"
}]
}
});

new Chart(document.getElementById("revenueChart"), {
type: "line",
data: {
labels: months,
datasets: [{
label: "Revenue",
data: revenueData,
borderColor: "#ff9800",
backgroundColor: "rgba(255,152,0,0.2)",
fill: true,
tension: 0.3
}]
}
});

const newsContainer = document.getElementById("newsContainer");

const mockNews = [
{
title: "JavaScript Trending",
description: "JS is most popular in 2026.",
source: { name: "Tech News" },
url: "#"
},
{
title: "AI Boosts Productivity",
description: "AI tools are everywhere.",
source: { name: "AI Daily" },
url: "#"
}
];

mockNews.forEach(article => {
const card = document.createElement("div");
card.className = "news-card";

card.innerHTML = `
<h4>${article.title}</h4>
<p>${article.description}</p>
<p>${article.source.name}</p>
<a href="${article.url}" target="_blank">Read More</a>
`;

newsContainer.appendChild(card);
});

const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");

function sendMessage() {
const msg = messageInput.value.trim();

if (!msg) return;

addMessage(msg, "sent");
messageInput.value = "";

setTimeout(() => {
addMessage("Auto reply: " + msg, "received");
}, 500);
}

function addMessage(text, type) {
const msgDiv = document.createElement("div");
msgDiv.className = "message " + type;
msgDiv.textContent = text;

chatBox.appendChild(msgDiv);
chatBox.scrollTop = chatBox.scrollHeight;
}
