
  let transactions = [];

  function addTransaction() {
    const desc = document.getElementById('desc').value;
    const amount = parseFloat(document.getElementById('amount').value);

    if (!desc || isNaN(amount)) {
      alert('Please enter valid data');
      return;
    }

    const transaction = {
      id: Date.now(),
      desc,
      amount
    };

    transactions.push(transaction);
    updateUI();

    document.getElementById('desc').value = '';
    document.getElementById('amount').value = '';
  }

  function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateUI();
  }

  function updateUI() {
    const list = document.getElementById('list');
    list.innerHTML = '';

    let balance = 0;

    transactions.forEach(t => {
      balance += t.amount;

      const div = document.createElement('div');
      div.classList.add('item');

      div.innerHTML = `
        <span>${t.desc} (₹${t.amount})</span>
        <button class="delete" onclick="deleteTransaction(${t.id})">X</button>
      `;

      list.appendChild(div);
    });

    document.getElementById('balance').innerText = `Balance: ₹${balance}`;
  }
