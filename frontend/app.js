const API_URL = 'http://localhost:5000/api/expenses';

const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const filterCategory = document.getElementById('filter-category');
const totalExpense = document.getElementById('total-expense');
const categoryTotals = document.getElementById('category-totals');

let expenses = [];
let editingId = null;

// Fetch expenses from API
async function fetchExpenses() {
  const category = filterCategory.value;
  let url = API_URL;
  if (category) url += `?category=${category}`;
  const res = await fetch(url);
  expenses = await res.json();
  renderExpenses();
  renderTotals();
}

// Render expenses list
function renderExpenses() {
  expenseList.innerHTML = '';
  expenses.forEach(exp => {
    const li = document.createElement('li');
    li.className = 'expense-item';
    li.innerHTML = `
      <div class="expense-info">
        <strong>${exp.title}</strong> - $${exp.amount} | ${exp.category} | ${new Date(exp.date).toLocaleDateString()}
      </div>
      <div class="expense-actions">
        <button class="edit" onclick="editExpense('${exp._id}')">Edit</button>
        <button onclick="deleteExpense('${exp._id}')">Delete</button>
      </div>
    `;
    expenseList.appendChild(li);
  });
}

// Render totals
function renderTotals() {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  totalExpense.textContent = `Total: $${total}`;
  const categories = ['Food', 'Travel', 'Bills', 'Other'];
  let catTotals = categories.map(cat => {
    const catSum = expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0);
    return `${cat}: $${catSum}`;
  }).join(' | ');
  categoryTotals.textContent = catTotals;
}

// Add or update expense
expenseForm.onsubmit = async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;
  const date = document.getElementById('date').value || new Date().toISOString().split('T')[0];
  const expenseData = { title, amount, category, date };

  if (editingId) {
    await fetch(`${API_URL}/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expenseData)
    });
    editingId = null;
  } else {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expenseData)
    });
  }
  expenseForm.reset();
  fetchExpenses();
};

// Edit expense
window.editExpense = async (id) => {
  const exp = expenses.find(e => e._id === id);
  if (!exp) return;
  document.getElementById('title').value = exp.title;
  document.getElementById('amount').value = exp.amount;
  document.getElementById('category').value = exp.category;
  document.getElementById('date').value = exp.date ? exp.date.split('T')[0] : '';
  editingId = id;
};

// Delete expense
window.deleteExpense = async (id) => {
  if (confirm('Delete this expense?')) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchExpenses();
  }
};

// Filter by category
filterCategory.onchange = fetchExpenses;

// Initial fetch
fetchExpenses();
