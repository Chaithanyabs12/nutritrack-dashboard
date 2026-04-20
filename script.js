if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

let meals = JSON.parse(localStorage.getItem("meals")) || [];
let barChart, pieChart;

window.onload = function () {
    displayMeals();
    showSection("dashboard", document.querySelector(".sidebar li"));
};

function addMeal() {
    let name = mealName.value;
    let calories = parseInt(caloriesInput.value);
    let type = mealType.value;

    if (!name || isNaN(calories)) return alert("Enter valid data");

    meals.push({ name, calories, type });
    localStorage.setItem("meals", JSON.stringify(meals));

    mealName.value = "";
    caloriesInput.value = "";

    displayMeals();
}

function displayMeals() {
    mealList.innerHTML = "";

    let total = 0;

    meals.forEach((m, i) => {
        total += m.calories;

        let li = document.createElement("li");
        li.innerHTML = `${m.name} (${m.type}) - ${m.calories}
        <button onclick="deleteMeal(${i})">X</button>`;
        mealList.appendChild(li);
    });

    totalCalories.innerText = total;
    mealCount.innerText = meals.length;

    updateCharts();
}

function deleteMeal(i) {
    meals.splice(i, 1);
    localStorage.setItem("meals", JSON.stringify(meals));
    displayMeals();
}

function calculateBMI() {
    let bmi = weight.value / (height.value * height.value);
    bmiResult.innerText = "BMI: " + bmi.toFixed(2);
}

function updateCharts() {
    let labels = meals.map(m => m.name);
    let data = meals.map(m => m.calories);

    let types = { Breakfast: 0, Lunch: 0, Dinner: 0 };
    meals.forEach(m => types[m.type] += m.calories);

    if (barChart) barChart.destroy();
    if (pieChart) pieChart.destroy();

    barChart = new Chart(barChartCanvas, {
        type: "bar",
        data: {
            labels,
            datasets: [{ label: "Calories", data }]
        }
    });

    pieChart = new Chart(pieChartCanvas, {
        type: "pie",
        data: {
            labels: Object.keys(types),
            datasets: [{ data: Object.values(types) }]
        }
    });
}

function showSection(section, el) {
    dashboardSection.style.display = "none";
    mealsSection.style.display = "none";
    bmiSection.style.display = "none";

    if (section === "dashboard") dashboardSection.style.display = "block";
    if (section === "meals") mealsSection.style.display = "block";
    if (section === "bmi") bmiSection.style.display = "block";

    document.querySelectorAll(".sidebar li").forEach(li => li.classList.remove("active"));
    el.classList.add("active");
}

function clearData() {
    localStorage.clear();
    location.reload();
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}