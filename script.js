const serials = [
  {
    id: 1,
    name: 'Во все тяжкие (Breaking Bad)',
    genre: 'Криминал',
    country: 'США',
    seasons: 5,
    status: 'Завершён',
  },
  {
    id: 2,
    name: 'Игра престолов (Game of Thrones)',
    genre: 'Фэнтези',
    country: 'США',
    seasons: 8,
    status: 'Завершён',
  },
  {
    id: 3,
    name: 'Тьма (Dark)',
    genre: 'Фантастика',
    country: 'Германия',
    seasons: 3,
    status: 'Завершён',
  },

  {
    id: 4,
    name: 'Очень странные дела (Stranger Things)',
    genre: 'Фантастика',
    country: 'США',
    seasons: 4,
    status: 'Продолжается',
  },
  {
    id: 5,
    name: 'Шерлок (Sherlock)',
    genre: 'Детектив',
    country: 'Великобритания',
    seasons: 4,
    status: 'Завершён',
  },
  {
    id: 6,
    name: 'Друзья (Friends)',
    genre: 'Комедия',
    country: 'США',
    seasons: 10,
    status: 'Завершён',
  },
  {
    id: 7,
    name: 'Доктор Хаус (House M.D.)',
    genre: 'Драма',
    country: 'США',
    seasons: 8,
    status: 'Завершён',
  },
  {
    id: 8,
    name: 'Мандалорец (The Mandalorian)',
    genre: 'Фантастика',
    country: 'США',
    seasons: 3,
    status: 'Продолжается',
  },
  {
    id: 9,
    name: 'Ведьмак (The Witcher)',
    genre: 'Фэнтези',
    country: 'США',
    seasons: 3,
    status: 'Продолжается',
  },
  {
    id: 10,
    name: 'Карточный домик (House of Cards)',
    genre: 'Драма',
    country: 'США',
    seasons: 6,
    status: 'Завершён',
  },
  {
    id: 11,
    name: 'Лучше звоните Солу (Better Call Saul)',
    genre: 'Криминал',
    country: 'США',
    seasons: 6,
    status: 'Завершён',
  },
  {
    id: 12,
    name: 'Офис (The Office)',
    genre: 'Комедия',
    country: 'США',
    seasons: 9,
    status: 'Завершён',
  },
  {
    id: 13,
    name: 'Чёрное зеркало (Black Mirror)',
    genre: 'Фантастика',
    country: 'Великобритания',
    seasons: 6,
    status: 'Продолжается',
  },
  {
    id: 14,
    name: 'Нарко (Narcos)',
    genre: 'Криминал',
    country: 'США',
    seasons: 3,
    status: 'Завершён',
  },
  {
    id: 15,
    name: 'Клан Сопрано (The Sopranos)',
    genre: 'Криминал',
    country: 'США',
    seasons: 6,
    status: 'Завершён',
  },
  {
    id: 16,
    name: 'Фарго (Fargo)',
    genre: 'Криминал',
    country: 'США',
    seasons: 5,
    status: 'Продолжается',
  },
  {
    id: 17,
    name: 'Корона (The Crown)',
    genre: 'Драма',
    country: 'Великобритания',
    seasons: 6,
    status: 'Завершён',
  },
  {
    id: 18,
    name: 'Эйфория (Euphoria)',
    genre: 'Драма',
    country: 'США',
    seasons: 2,
    status: 'Продолжается',
  },
  {
    id: 19,
    name: 'Люцифер (Lucifer)',
    genre: 'Фэнтези',
    country: 'США',
    seasons: 6,
    status: 'Завершён',
  },
  {
    id: 20,
    name: 'Бумажный дом (La Casa de Papel)',
    genre: 'Криминал',
    country: 'Испания',
    seasons: 5,
    status: 'Завершён',
  },
];

const sortFields = [
  { value: 'name', label: 'Название' },
  { value: 'genre', label: 'Жанр' },
  { value: 'country', label: 'Страна' },
  { value: 'seasons', label: 'Сезонов' },
  { value: 'status', label: 'Статус' },
];

function normalizeValue(value) {
  return String(value).trim().toLowerCase();
}

function renderTable(rows) {
  const tableBody = document.querySelector('#serials-table tbody');

  if (!tableBody) {
    return;
  }

  tableBody.innerHTML = '';

  rows.forEach((serial) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${serial.id}</td>
      <td>${serial.name}</td>
      <td>${serial.genre}</td>
      <td>${serial.country}</td>
      <td>${serial.seasons}</td>
      <td>${serial.status}</td>
    `;
    tableBody.appendChild(row);
  });
}

function getFilterValues() {
  return {
    name: normalizeValue(document.getElementById('filter-name')?.value ?? ''),
    genre: normalizeValue(document.getElementById('filter-genre')?.value ?? ''),
    country: normalizeValue(document.getElementById('filter-country')?.value ?? ''),
    status: normalizeValue(document.getElementById('filter-status')?.value ?? ''),
  };
}

function applyFilters(rows, filters) {
  return rows.filter((serial) => {
    return normalizeValue(serial.name).includes(filters.name)
      && normalizeValue(serial.genre).includes(filters.genre)
      && normalizeValue(serial.country).includes(filters.country)
      && normalizeValue(serial.status).includes(filters.status);
  });
}

function compareSerials(firstSerial, secondSerial, field) {
  const firstValue = firstSerial[field];
  const secondValue = secondSerial[field];

  if (typeof firstValue === 'number' && typeof secondValue === 'number') {
    return firstValue - secondValue;
  }

  return String(firstValue).localeCompare(String(secondValue), 'ru', { sensitivity: 'base' });
}

function getSortLevels() {
  const levels = [];

  for (let index = 1; index <= 4; index += 1) {
    const field = document.getElementById(`sort-level-${index}`)?.value ?? '';
    const desc = document.getElementById(`sort-desc-${index}`)?.checked ?? false;

    if (field) {
      levels.push({ field, desc });
    }
  }

  return levels;
}

function applySorting(rows, sortLevels) {
  if (!sortLevels.length) {
    return [...rows];
  }

  return [...rows].sort((firstSerial, secondSerial) => {
    for (const level of sortLevels) {
      const result = compareSerials(firstSerial, secondSerial, level.field);

      if (result !== 0) {
        return level.desc ? -result : result;
      }
    }

    return firstSerial.id - secondSerial.id;
  });
}

function buildOptions(currentValue, usedFields) {
  const defaultOption = '<option value="">Не выбрано</option>';
  const fieldOptions = sortFields
    .filter((field) => !usedFields.has(field.value) || field.value === currentValue)
    .map((field) => `<option value="${field.value}">${field.label}</option>`)
    .join('');

  return defaultOption + fieldOptions;
}

function updateSortSelects() {
  const selects = Array.from(document.querySelectorAll('.js-sort-field'));
  const selectedFields = [];

  selects.forEach((select) => {
    const previousSelections = new Set(selectedFields);
    const currentValue = select.value;

    select.innerHTML = buildOptions(currentValue, previousSelections);

    if (sortFields.some((field) => field.value === currentValue) && !previousSelections.has(currentValue)) {
      select.value = currentValue;
      selectedFields.push(currentValue);
    } else {
      select.value = '';
    }
  });
}

function refreshTable() {
  const filters = getFilterValues();
  const filteredRows = applyFilters(serials, filters);
  const sortedRows = applySorting(filteredRows, getSortLevels());

  renderTable(sortedRows);
}

document.addEventListener('DOMContentLoaded', () => {
  const table = document.getElementById('serials-table');

  if (!table) {
    return;
  }

  const filterInputs = [
    document.getElementById('filter-name'),
    document.getElementById('filter-genre'),
    document.getElementById('filter-country'),
    document.getElementById('filter-status'),
  ].filter(Boolean);

  const sortSelects = Array.from(document.querySelectorAll('.js-sort-field'));
  const sortButton = document.getElementById('sort-button');

  updateSortSelects();
  refreshTable();

  filterInputs.forEach((input) => {
    input.addEventListener('input', refreshTable);
  });

  sortSelects.forEach((select) => {
    select.addEventListener('change', () => {
      updateSortSelects();
    });
  });

  if (sortButton) {
    sortButton.addEventListener('click', refreshTable);
  }
});
