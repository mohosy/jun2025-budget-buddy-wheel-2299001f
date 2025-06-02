var form = document.getElementById('entry-form');
var nameInput = document.getElementById('name');
var amountInput = document.getElementById('amount');
var list = document.getElementById('list');
var totalEl = document.getElementById('total');
var sampleBtn = document.getElementById('sample');
var clearBtn = document.getElementById('clear');

var storageKey = 'budget-buddy-wheel-v1';
var items = loadItems();

render();

form.onsubmit = function (e) {
  e.preventDefault();

  var name = nameInput.value.trim();
  var amount = parseFloat(amountInput.value);
  if (!name || isNaN(amount) || amount <= 0) return;

  items.push({
    id: Date.now() + '-' + Math.random().toString(16).slice(2),
    name: name,
    amount: amount
  });

  nameInput.value = '';
  amountInput.value = '';
  saveItems();
  render();
};

sampleBtn.onclick = function () {
  items = [
    { id: '1', name: 'Food', amount: 260 },
    { id: '2', name: 'Transport', amount: 90 },
    { id: '3', name: 'Gym', amount: 45 },
    { id: '4', name: 'Fun', amount: 120 }
  ];
  saveItems();
  render();
};

clearBtn.onclick = function () {
  items = [];
  saveItems();
  render();
};

function render() {
  list.innerHTML = '';

  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].amount;
  }

  totalEl.textContent = total.toFixed(2);

  if (items.length === 0) {
    var li = document.createElement('li');
    li.className = 'item';
    li.textContent = 'No categories yet.';
    list.appendChild(li);
    return;
  }

  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    var percent = total > 0 ? (item.amount / total) * 100 : 0;

    var li = document.createElement('li');
    li.className = 'item';

    var row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = '<strong>' + escapeHtml(item.name) + '</strong><span>$' + item.amount.toFixed(2) + ' (' + percent.toFixed(1) + '%)</span>';

    var bar = document.createElement('div');
    bar.className = 'bar';

    var fill = document.createElement('div');
    fill.className = 'fill';
    fill.style.width = percent + '%';

    bar.appendChild(fill);
    li.appendChild(row);
    li.appendChild(bar);
    list.appendChild(li);
  }
}

function loadItems() {
  try {
    var raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    var parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveItems() {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
