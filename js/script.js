console.log("Expense tracker is doing its work!");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionform = document.getElementById("transaction-form");
const  transactionlist= document.getElementById("transaction-list");

const totalBalance = document.getElementById("total-balance");
const totalIncome = document.getElementById("total-income");
const totalExpenses = document.getElementById("total-expenses");


const typeFilter = document.getElementById("type-filter");
const categoryFilter = document.getElementById("category-filter");
const dateFilter = document.getElementById("date-filter");
const monthFilter = document.getElementById("month-filter");
const resetFilters = document.getElementById("reset-filters");

transactionform.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    if (description === "" || amount <= 0 || !Number.isFinite(amount)) {
    alert("Please enter a valid description and amount.");
    return;
}
    const category = categoryInput.value;
    const date = dateInput.value;
    if (date === "") {
    alert("Please select a transaction date.");
    return;
}

    const transaction = {
    description: description,
    amount: amount,
    type: type,
    category: category,
    date: date
};

transactions.push(transaction);

saveTransactions();
displayTransactions();
transactionform.reset();
updateSummary();

});

// Display transactions in the table
function displayTransactions() {

    transactionlist.innerHTML = "";

    const selectedType = typeFilter.value;
    const selectedCategory = categoryFilter.value;
    const selectedDate = dateFilter.value;
    const selectedMonth = monthFilter.value;

const filteredTransactions = transactions.filter(function(item) {

    if (selectedType !== "all" && item.type !== selectedType) {
    return false;
}

if (selectedCategory !== "all" && item.category !== selectedCategory) {
    return false;
}

if (selectedDate !== "" && item.date !== selectedDate) {
    return false;
}

if (selectedMonth !== "" && item.date.slice(0, 7) !== selectedMonth) {
    return false;
}

return true;

});

filteredTransactions.forEach(function(item) {

        const row = transactionlist.insertRow();

        row.insertCell().textContent = item.description;
        row.insertCell().textContent = item.category;
        row.insertCell().textContent = item.type;
        row.insertCell().textContent = "₹" + item.amount;
        row.insertCell().textContent = item.date;

        const actionCell = row.insertCell();

        actionCell.innerHTML = `<button onclick="deleteTransaction(${transactions.indexOf(item)})">Delete</button>`;

    });

}

function saveTransactions() {

    localStorage.setItem("transactions", JSON.stringify(transactions));

}

function updateSummary() {

    let income = 0;
    let expenses = 0;

    transactions.forEach(function(item) {

        if (item.type === "income") {
            income = income + item.amount;
        }

        else if (item.type === "expense") {
            expenses = expenses + item.amount;
        }

    });

    const balance = income - expenses;

    totalIncome.textContent = "₹" + income;
    totalExpenses.textContent = "₹" + expenses;
    totalBalance.textContent = "₹" + balance;

}

function deleteTransaction(index) {

    transactions.splice(index, 1);

    
    saveTransactions();
    displayTransactions();
    updateSummary();

}

typeFilter.addEventListener("change", function() {

    displayTransactions();

});

categoryFilter.addEventListener("change", function() {

    displayTransactions();

});

dateFilter.addEventListener("change", function() {

    displayTransactions();

});

monthFilter.addEventListener("change", function() {

    displayTransactions();

});

resetFilters.addEventListener("click", function() {

    typeFilter.value = "all";
    categoryFilter.value = "all";
    dateFilter.value = "";
    monthFilter.value = "";

    displayTransactions();

});

displayTransactions();
updateSummary();
