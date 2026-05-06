const { useMemo, useState } = React;
const h = React.createElement;

const serials = [
  { id: 1, name: 'Во все тяжкие (Breaking Bad)', genre: 'Криминал', country: 'США', seasons: 5, status: 'Завершён' },
  { id: 2, name: 'Игра престолов (Game of Thrones)', genre: 'Фэнтези', country: 'США', seasons: 8, status: 'Завершён' },
  { id: 3, name: 'Тьма (Dark)', genre: 'Фантастика', country: 'Германия', seasons: 3, status: 'Завершён' },
  { id: 4, name: 'Очень странные дела (Stranger Things)', genre: 'Фантастика', country: 'США', seasons: 4, status: 'Продолжается' },
  { id: 5, name: 'Шерлок (Sherlock)', genre: 'Детектив', country: 'Великобритания', seasons: 4, status: 'Завершён' },
  { id: 6, name: 'Друзья (Friends)', genre: 'Комедия', country: 'США', seasons: 10, status: 'Завершён' },
  { id: 7, name: 'Доктор Хаус (House M.D.)', genre: 'Драма', country: 'США', seasons: 8, status: 'Завершён' },
  { id: 8, name: 'Мандалорец (The Mandalorian)', genre: 'Фантастика', country: 'США', seasons: 3, status: 'Продолжается' },
  { id: 9, name: 'Ведьмак (The Witcher)', genre: 'Фэнтези', country: 'США', seasons: 3, status: 'Продолжается' },
  { id: 10, name: 'Карточный домик (House of Cards)', genre: 'Драма', country: 'США', seasons: 6, status: 'Завершён' },
  { id: 11, name: 'Лучше звоните Солу (Better Call Saul)', genre: 'Криминал', country: 'США', seasons: 6, status: 'Завершён' },
  { id: 12, name: 'Офис (The Office)', genre: 'Комедия', country: 'США', seasons: 9, status: 'Завершён' },
  { id: 13, name: 'Чёрное зеркало (Black Mirror)', genre: 'Фантастика', country: 'Великобритания', seasons: 6, status: 'Продолжается' },
  { id: 14, name: 'Нарко (Narcos)', genre: 'Криминал', country: 'США', seasons: 3, status: 'Завершён' },
  { id: 15, name: 'Клан Сопрано (The Sopranos)', genre: 'Криминал', country: 'США', seasons: 6, status: 'Завершён' },
  { id: 16, name: 'Фарго (Fargo)', genre: 'Криминал', country: 'США', seasons: 5, status: 'Продолжается' },
  { id: 17, name: 'Корона (The Crown)', genre: 'Драма', country: 'Великобритания', seasons: 6, status: 'Завершён' },
  { id: 18, name: 'Эйфория (Euphoria)', genre: 'Драма', country: 'США', seasons: 2, status: 'Продолжается' },
  { id: 19, name: 'Люцифер (Lucifer)', genre: 'Фэнтези', country: 'США', seasons: 6, status: 'Завершён' },
  { id: 20, name: 'Бумажный дом (La Casa de Papel)', genre: 'Криминал', country: 'Испания', seasons: 5, status: 'Завершён' },
];

const sortFields = [
  { value: 'name', label: 'Название' },
  { value: 'genre', label: 'Жанр' },
  { value: 'country', label: 'Страна' },
  { value: 'seasons', label: 'Сезонов' },
  { value: 'status', label: 'Статус' },
];

const emptyFilters = {
  name: '',
  genre: '',
  country: '',
  status: '',
};

const emptySortLevels = [
  { field: '', desc: false },
  { field: '', desc: false },
  { field: '', desc: false },
];

function normalizeValue(value) {
  return String(value).trim().toLowerCase();
}

function compareSerials(firstSerial, secondSerial, field) {
  const firstValue = firstSerial[field];
  const secondValue = secondSerial[field];

  if (typeof firstValue === 'number' && typeof secondValue === 'number') {
    return firstValue - secondValue;
  }

  return String(firstValue).localeCompare(String(secondValue), 'ru', {
    sensitivity: 'base',
    numeric: true,
  });
}

function applyFilters(rows, filters) {
  return rows.filter((serial) => (
    normalizeValue(serial.name).includes(normalizeValue(filters.name))
    && normalizeValue(serial.genre).includes(normalizeValue(filters.genre))
    && normalizeValue(serial.country).includes(normalizeValue(filters.country))
    && normalizeValue(serial.status).includes(normalizeValue(filters.status))
  ));
}

function applySorting(rows, sortLevels) {
  const activeSortLevels = sortLevels.filter((level) => level.field);

  if (!activeSortLevels.length) {
    return [...rows];
  }

  return [...rows].sort((firstSerial, secondSerial) => {
    for (const level of activeSortLevels) {
      const result = compareSerials(firstSerial, secondSerial, level.field);

      if (result !== 0) {
        return level.desc ? -result : result;
      }
    }

    return firstSerial.id - secondSerial.id;
  });
}

function SortSelect({ index, value, sortLevels, onChange }) {
  const usedFields = sortLevels
    .map((item, itemIndex) => (itemIndex === index ? '' : item.field))
    .filter(Boolean);

  return h('select', {
    id: `sort-level-${index + 1}`,
    value,
    onChange: (event) => onChange(index, event.target.value),
  },
    h('option', { value: '' }, 'Не выбрано'),
    sortFields.map((field) => h('option', {
      key: field.value,
      value: field.value,
      disabled: usedFields.includes(field.value),
    }, field.label)),
  );
}

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  const buttons = [];
  for (let page = 1; page <= totalPages; page += 1) {
    buttons.push(
      h('button', {
        key: page,
        type: 'button',
        disabled: page === currentPage,
        onClick: () => onPageChange(page),
      }, page),
    );
  }

  return h('div', { className: 'pagination' },
    h('button', {
      type: 'button',
      disabled: currentPage === 1,
      onClick: () => onPageChange(currentPage - 1),
    }, 'Назад'),
    ...buttons,
    h('button', {
      type: 'button',
      disabled: currentPage === totalPages,
      onClick: () => onPageChange(currentPage + 1),
    }, 'Вперёд'),
    h('span', null, `Страница ${currentPage} из ${totalPages}`),
  );
}

function SerialsTableApp() {
  const [filters, setFilters] = useState(emptyFilters);
  const [sortLevels, setSortLevels] = useState(emptySortLevels);
  const [appliedSortLevels, setAppliedSortLevels] = useState(emptySortLevels);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredRows = useMemo(() => applyFilters(serials, filters), [filters]);
  const sortedRows = useMemo(() => applySorting(filteredRows, appliedSortLevels), [filteredRows, appliedSortLevels]);

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const currentRows = sortedRows.slice(startIndex, startIndex + pageSize);

  function updateFilter(field, value) {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  }

  function updateSortField(index, value) {
    setSortLevels((prev) => prev.map((level, levelIndex) => (
      levelIndex === index ? { ...level, field: value } : level
    )));
  }

  function updateSortDesc(index, checked) {
    setSortLevels((prev) => prev.map((level, levelIndex) => (
      levelIndex === index ? { ...level, desc: checked } : level
    )));
  }

  function applyCurrentSorting() {
    setAppliedSortLevels(sortLevels.map((level) => ({ ...level })));
    setCurrentPage(1);
  }

  function resetAll() {
    setFilters(emptyFilters);
    setSortLevels(emptySortLevels);
    setAppliedSortLevels(emptySortLevels);
    setPageSize(5);
    setCurrentPage(1);
  }

  return h(React.Fragment, null,
    h('fieldset', null,
      h('legend', null, 'Фильтрация таблицы'),
      h('label', null,
        'Название:',
        ' ',
        h('input', {
          id: 'filter-name',
          type: 'search',
          value: filters.name,
          onChange: (event) => updateFilter('name', event.target.value),
        }),
      ),
      h('br'),
      h('label', null,
        'Жанр:',
        ' ',
        h('input', {
          id: 'filter-genre',
          type: 'search',
          value: filters.genre,
          onChange: (event) => updateFilter('genre', event.target.value),
        }),
      ),
      h('br'),
      h('label', null,
        'Страна:',
        ' ',
        h('input', {
          id: 'filter-country',
          type: 'search',
          value: filters.country,
          onChange: (event) => updateFilter('country', event.target.value),
        }),
      ),
      h('br'),
      h('label', null,
        'Статус:',
        ' ',
        h('input', {
          id: 'filter-status',
          type: 'search',
          value: filters.status,
          onChange: (event) => updateFilter('status', event.target.value),
        }),
      ),
    ),

    h('fieldset', null,
      h('legend', null, 'Многоуровневая сортировка'),
      [0, 1, 2].map((index) => h(React.Fragment, { key: index },
        h('label', null,
          `${index === 0 ? 'Первый' : index === 1 ? 'Второй' : 'Третий'} уровень: `,
          h(SortSelect, {
            index,
            value: sortLevels[index].field,
            sortLevels,
            onChange: updateSortField,
          }),
          ' по убыванию? ',
          h('input', {
            id: `sort-desc-${index + 1}`,
            type: 'checkbox',
            checked: sortLevels[index].desc,
            onChange: (event) => updateSortDesc(index, event.target.checked),
          }),
        ),
        h('br'),
      )),
      h('input', {
        id: 'sort-button',
        type: 'button',
        value: 'Сортировать',
        onClick: applyCurrentSorting,
      }),
      ' ',
      h('input', {
        type: 'button',
        value: 'Сбросить',
        onClick: resetAll,
      }),
    ),

    h('div', { className: 'table-controls' },
      h('label', null,
        'Строк на странице: ',
        h('select', {
          value: pageSize,
          onChange: (event) => {
            setPageSize(Number(event.target.value));
            setCurrentPage(1);
          },
        },
          h('option', { value: 5 }, '5'),
          h('option', { value: 10 }, '10'),
          h('option', { value: 15 }, '15'),
        ),
      ),
    ),

    h('h2', null, 'Таблица сериалов'),
    h('div', { className: 'table-info' }, `Найдено записей: ${sortedRows.length}`),

    h('table', {
      id: 'serials-table',
      border: '1',
      cellPadding: '6',
      cellSpacing: '0',
    },
      h('thead', null,
        h('tr', null,
          h('th', null, '№'),
          h('th', null, 'Название'),
          h('th', null, 'Жанр'),
          h('th', null, 'Страна'),
          h('th', null, 'Сезонов'),
          h('th', null, 'Статус'),
        ),
      ),
      h('tbody', null,
        currentRows.length
          ? currentRows.map((serial) => h('tr', { key: serial.id },
            h('td', null, serial.id),
            h('td', null, serial.name),
            h('td', null, serial.genre),
            h('td', null, serial.country),
            h('td', null, serial.seasons),
            h('td', null, serial.status),
          ))
          : h('tr', null,
            h('td', { colSpan: '6', align: 'center' }, 'Нет данных для отображения'),
          ),
      ),
    ),

    h(Pagination, {
      currentPage: safeCurrentPage,
      totalPages,
      onPageChange: setCurrentPage,
    }),
  );
}

const root = ReactDOM.createRoot(document.getElementById('react-serials-table'));
root.render(h(SerialsTableApp));
