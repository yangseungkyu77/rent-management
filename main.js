
class RentTable extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const year = this.getAttribute('year');
    const isEditable = this.hasAttribute('editable');
    const data = JSON.parse(localStorage.getItem(`rent-${year}`)) || {};

    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');

    thead.innerHTML = `
      <tr>
        <th>월</th>
        <th>납부일</th>
        <th>납부금액</th>
      </tr>
    `;

    for (let month = 1; month <= 12; month++) {
      const row = document.createElement('tr');
      const monthData = data[month] || { date: '', amount: '' };
      row.innerHTML = `
        <td>${month}월</td>
        <td><input type="text" value="${monthData.date}" ${!isEditable ? 'disabled' : ''}></td>
        <td><input type="text" value="${monthData.amount}" ${!isEditable ? 'disabled' : ''}></td>
      `;
      tbody.appendChild(row);
    }

    table.appendChild(thead);
    table.appendChild(tbody);
    this.shadowRoot.appendChild(table);
  }
}

customElements.define('rent-table', RentTable);

const tabsContainer = document.getElementById('tabs');
const rentTableContainer = document.getElementById('rent-table-container');
const addYearButton = document.getElementById('add-year');
const prevYearButton = document.getElementById('prev-year');
const nextYearButton = document.getElementById('next-year');
const saveButton = document.getElementById('save-button');

let years = JSON.parse(localStorage.getItem('rent-years')) || [2025, 2026];
let activeYear = years[0];

function renderTabs() {
  tabsContainer.innerHTML = '';
  years.forEach(year => {
    const tab = document.createElement('div');
    tab.classList.add('tab');
    if (year === activeYear) {
      tab.classList.add('active');
    }
    tab.textContent = year;
    tab.addEventListener('click', () => {
      activeYear = year;
      renderTabs();
      renderTable();
    });
    tabsContainer.appendChild(tab);
  });
}

function renderTable() {
  rentTableContainer.innerHTML = '';
  const rentTable = document.createElement('rent-table');
  rentTable.setAttribute('year', activeYear);
  if (window.location.pathname.includes('landlord.html')) {
    rentTable.setAttribute('editable', '');
  }
  rentTableContainer.appendChild(rentTable);
}

if (addYearButton) {
  addYearButton.addEventListener('click', () => {
    const newYear = years.length > 0 ? Math.max(...years) + 1 : new Date().getFullYear();
    years.push(newYear);
    localStorage.setItem('rent-years', JSON.stringify(years));
    activeYear = newYear;
    renderTabs();
    renderTable();
  });
}

if (prevYearButton) {
  prevYearButton.addEventListener('click', () => {
    const index = years.indexOf(activeYear);
    if (index > 0) {
      [years[index], years[index - 1]] = [years[index - 1], years[index]];
      localStorage.setItem('rent-years', JSON.stringify(years));
      renderTabs();
    }
  });
}

if (nextYearButton) {
  nextYearButton.addEventListener('click', () => {
    const index = years.indexOf(activeYear);
    if (index < years.length - 1) {
      [years[index], years[index + 1]] = [years[index + 1], years[index]];
      localStorage.setItem('rent-years', JSON.stringify(years));
      renderTabs();
    }
  });
}

if (saveButton) {
  saveButton.addEventListener('click', () => {
    const table = rentTableContainer.querySelector('rent-table').shadowRoot.querySelector('table');
    const data = {};
    for (let i = 1; i <= 12; i++) {
      const row = table.rows[i];
      data[i] = {
        date: row.cells[1].querySelector('input').value,
        amount: row.cells[2].querySelector('input').value,
      };
    }
    localStorage.setItem(`rent-${activeYear}`, JSON.stringify(data));
    alert('저장되었습니다.');
  });
}

renderTabs();
renderTable();
