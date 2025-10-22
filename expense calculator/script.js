const desc = document.getElementById('desc');
const amount = document.getElementById('amount');
const list = document.getElementById('list');
const balance = document.getElementById('balance');
const income = document.getElementById('income');
const expense = document.getElementById('expense');
const addBtn = document.getElementById('addBtn');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function updateValues() {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0).toFixed(2);
  const inc = amounts.filter(a => a > 0).reduce((acc, val) => acc + val, 0).toFixed(2);
  const exp = amounts.filter(a => a < 0).reduce((acc, val) => acc + val, 0).toFixed(2);

  balance.textContent = `₹${total}`;
  income.textContent = `₹${inc}`;
  expense.textContent = `₹${Math.abs(exp)}`;
}

function renderTransactions() {
  list.innerHTML = '';
  transactions.forEach(t => {
    const li = document.createElement('li');
    li.classList.add(t.amount < 0 ? 'expense' : 'income');
    li.innerHTML = `
      ${t.desc} <span>${t.amount < 0 ? '-' : '+'}₹${Math.abs(t.amount)}</span>
      <button class="delete-btn" onclick="deleteTransaction(${t.id})">×</button>
    `;
    list.appendChild(li);
  });
  updateValues();
}

function addTransaction() {
  if (desc.value.trim() === '' || amount.value.trim() === '') return alert('Enter details!');
  const transaction = {
    id: Date.now(),
    desc: desc.value,
    amount: +amount.value
  };
  transactions.push(transaction);
  localStorage.setItem('transactions', JSON.stringify(transactions));
  renderTransactions();
  desc.value = '';
  amount.value = '';
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  localStorage.setItem('transactions', JSON.stringify(transactions));
  renderTransactions();
}

addBtn.addEventListener('click', addTransaction);

renderTransactions();
