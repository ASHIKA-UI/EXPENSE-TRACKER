const form = document.getElementById("expense-form");
const list = document.getElementById("expense-list");
const totalAmount = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function renderExpenses() {
  list.innerHTML = "";
  let total = 0;

  expenses.forEach((exp, index) => {
    total += parseInt(exp.amount);

    const li = document.createElement("li");
    li.className = "expense-item";

    li.innerHTML = `
      ${exp.title} — ₹${exp.amount} — ${exp.date}
      <button onclick="deleteExpense(${index})">❌</button>
    `;

    list.appendChild(li);
  });

  totalAmount.textContent = total;
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const expense = {
    title: document.getElementById("title").value,
    amount: document.getElementById("amount").value,
    date: document.getElementById("date").value
  };

  expenses.push(expense);
  renderExpenses();
  form.reset();
});

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}

renderExpenses();
