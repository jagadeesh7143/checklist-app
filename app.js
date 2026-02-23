/* ============================================================
   CheckFlow – App Logic
   ============================================================ */

// ─── Default data ────────────────────────────────────────────

const DEFAULT_LISTS = [
  {
    id: 'stage-1',
    name: 'Stage 1 – Core Java',
    items: [
      // ── Language Basics ─────────────────────────────────────
      { id: 's1-cat-0', isHeader: true, text: 'Language Basics' },
      { id: 's1-1',  done: false, text: 'I can declare classes, fields, constructors, and methods without looking up syntax' },
      { id: 's1-2',  done: false, text: 'I understand public, private, protected, and default access' },
      { id: 's1-3',  done: false, text: 'I understand packages and imports' },
      // ── OOP Foundations ─────────────────────────────────────
      { id: 's1-cat-1', isHeader: true, text: 'OOP Foundations' },
      { id: 's1-4',  done: false, text: 'I can explain encapsulation in my own words' },
      { id: 's1-5',  done: false, text: 'I can create and implement an interface' },
      { id: 's1-6',  done: false, text: 'I understand inheritance and when not to use it' },
      { id: 's1-7',  done: false, text: 'I understand polymorphism through interface references' },
      // ── Collections and Data Handling ────────────────────────
      { id: 's1-cat-2', isHeader: true, text: 'Collections and Data Handling' },
      { id: 's1-8',  done: false, text: 'I can use List, Map, and Set confidently' },
      { id: 's1-9',  done: false, text: 'I can iterate using loops and streams' },
      { id: 's1-10', done: false, text: 'I can filter and transform collections using streams' },
      { id: 's1-11', done: false, text: 'I understand Optional and when to use it' },
      // ── Exceptions ──────────────────────────────────────────
      { id: 's1-cat-3', isHeader: true, text: 'Exceptions' },
      { id: 's1-12', done: false, text: 'I understand checked vs unchecked exceptions' },
      { id: 's1-13', done: false, text: 'I can create a custom exception' },
      { id: 's1-14', done: false, text: 'I can handle exceptions properly with try-catch' },
      { id: 's1-15', done: false, text: 'I understand how exceptions propagate up the call stack' },
      // ── Modern Java 17 ──────────────────────────────────────
      { id: 's1-cat-4', isHeader: true, text: 'Modern Java 17' },
      { id: 's1-16', done: false, text: 'I can create and use records' },
      { id: 's1-17', done: false, text: 'I understand immutability and why it matters' },
      { id: 's1-18', done: false, text: 'I can use switch expressions' },
    ]
  },
  {
    id: 'stage-2',
    name: 'Stage 2 – Spring Boot',
    items: [
      // ── Project Structure ────────────────────────────────────
      { id: 's2-cat-0', isHeader: true, text: 'Project Structure' },
      { id: 's2-1',  done: false, text: 'I understand Controller → Service → Repository layering' },
      { id: 's2-2',  done: false, text: 'I understand dependency injection and constructor injection' },
      { id: 's2-3',  done: false, text: 'I can explain what @SpringBootApplication does' },
      // ── REST APIs ───────────────────────────────────────────
      { id: 's2-cat-1', isHeader: true, text: 'REST APIs' },
      { id: 's2-4',  done: false, text: 'I can create a REST endpoint' },
      { id: 's2-5',  done: false, text: 'I can accept request bodies with @RequestBody' },
      { id: 's2-6',  done: false, text: 'I can return JSON responses using @RestController' },
      { id: 's2-7',  done: false, text: 'I can use @PathVariable and @RequestParam correctly' },
      // ── Data Persistence ────────────────────────────────────
      { id: 's2-cat-2', isHeader: true, text: 'Data Persistence' },
      { id: 's2-8',  done: false, text: 'I can create a JPA entity with proper annotations' },
      { id: 's2-9',  done: false, text: 'I understand how Spring Data JPA repositories work' },
      { id: 's2-10', done: false, text: 'I can write derived query methods' },
      { id: 's2-11', done: false, text: 'I can write custom JPQL queries with @Query' },
      // ── Validation & Error Handling ─────────────────────────
      { id: 's2-cat-3', isHeader: true, text: 'Validation & Error Handling' },
      { id: 's2-12', done: false, text: 'I can use Bean Validation annotations (@NotNull, @Size, etc.)' },
      { id: 's2-13', done: false, text: 'I can handle errors globally with @ControllerAdvice' },
      { id: 's2-14', done: false, text: 'I can return meaningful HTTP status codes' },
      // ── Testing ─────────────────────────────────────────────
      { id: 's2-cat-4', isHeader: true, text: 'Testing' },
      { id: 's2-15', done: false, text: 'I can write unit tests for service layer logic' },
      { id: 's2-16', done: false, text: 'I can mock dependencies with Mockito' },
      { id: 's2-17', done: false, text: 'I can write integration tests with @SpringBootTest' },
    ]
  }
];

// ─── State ───────────────────────────────────────────────────

let lists          = [];
let activeListId   = null;
let filter         = 'all';   // 'all' | 'active' | 'done'

// ─── Persistence ─────────────────────────────────────────────

function load() {
  try {
    const saved = localStorage.getItem('checkflow-v2');
    if (saved) {
      const parsed = JSON.parse(saved);
      lists        = parsed.lists        || DEFAULT_LISTS;
      activeListId = parsed.activeListId || lists[0]?.id || null;
    } else {
      lists        = structuredClone(DEFAULT_LISTS);
      activeListId = lists[0]?.id || null;
    }
  } catch {
    lists        = structuredClone(DEFAULT_LISTS);
    activeListId = lists[0]?.id || null;
  }
}

function save() {
  localStorage.setItem('checkflow-v2', JSON.stringify({ lists, activeListId }));
}

// ─── Helpers ─────────────────────────────────────────────────

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function getActiveList() {
  return lists.find(l => l.id === activeListId) || null;
}

function taskItems(list) {
  return list.items.filter(i => !i.isHeader);
}

// ─── Rendering ───────────────────────────────────────────────

function renderAll() {
  renderTabs();
  renderTasks();
  renderProgress();
}

/* ---- Tabs ---- */
function renderTabs() {
  const nav = document.getElementById('list-nav');
  nav.innerHTML = '';
  lists.forEach(list => {
    const btn = document.createElement('button');
    btn.className = 'list-tab' + (list.id === activeListId ? ' active' : '');
    btn.dataset.id = list.id;

    const label = document.createElement('span');
    label.textContent = list.name;
    btn.appendChild(label);

    const del = document.createElement('button');
    del.className = 'tab-delete';
    del.title = 'Delete list';
    del.innerHTML = '&times;';
    del.setAttribute('aria-label', 'Delete ' + list.name);
    del.addEventListener('click', e => {
      e.stopPropagation();
      deleteList(list.id);
    });
    btn.appendChild(del);

    btn.addEventListener('click', () => {
      activeListId = list.id;
      save();
      renderAll();
    });

    // Double-click to rename
    label.addEventListener('dblclick', () => openModal(list.id));

    nav.appendChild(btn);
  });
}

/* ---- Tasks ---- */
function renderTasks() {
  const ul         = document.getElementById('task-list');
  const emptyState = document.getElementById('empty-state');
  ul.innerHTML     = '';

  const list = getActiveList();
  if (!list) {
    emptyState.hidden = false;
    return;
  }

  const visibleTasks = taskItems(list).filter(item => {
    if (filter === 'active') return !item.done;
    if (filter === 'done')   return item.done;
    return true;
  });

  if (visibleTasks.length === 0) {
    emptyState.hidden = false;
    const icon = document.querySelector('.empty-icon');
    const title = document.querySelector('.empty-title');
    const sub   = document.querySelector('.empty-sub');
    if (filter === 'done') {
      icon.textContent = '✅';
      title.textContent = 'Nothing done yet';
      sub.textContent = 'Check off some tasks to see them here.';
    } else if (filter === 'active') {
      icon.textContent = '🎉';
      title.textContent = 'All done!';
      sub.textContent = 'Every task in this list is completed.';
    } else {
      icon.textContent = '🎯';
      title.textContent = 'All clear!';
      sub.textContent = 'Add a task above to get started.';
    }
    return;
  }
  emptyState.hidden = true;

  // Build a merged render list (headers + visible tasks, but skip headers with no visible tasks below)
  const renderItems = buildRenderList(list, visibleTasks);

  renderItems.forEach(item => {
    if (item.isHeader) {
      const li = document.createElement('li');
      li.className = 'category-header';
      li.textContent = item.text;
      ul.appendChild(li);
      return;
    }

    const li = document.createElement('li');
    li.className = 'task-item' + (item.done ? ' done' : '');
    li.dataset.id = item.id;

    // Checkbox
    const check = document.createElement('div');
    check.className = 'task-check' + (item.done ? ' checked' : '');
    check.setAttribute('role', 'checkbox');
    check.setAttribute('aria-checked', item.done);
    check.setAttribute('tabindex', '0');
    check.addEventListener('click', () => toggleItem(item.id));
    check.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleItem(item.id); }
    });

    // Label
    const label = document.createElement('span');
    label.className = 'task-label';
    label.textContent = item.text;

    // Delete
    const del = document.createElement('button');
    del.className = 'task-delete';
    del.title = 'Delete task';
    del.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path d="M2 2l11 11M13 2L2 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    del.addEventListener('click', () => removeItem(item.id));

    li.appendChild(check);
    li.appendChild(label);
    li.appendChild(del);
    ul.appendChild(li);
  });
}

function buildRenderList(list, visibleTaskIds) {
  const visibleSet = new Set(visibleTaskIds.map(i => i.id));
  const result = [];
  let pendingHeader = null;
  let headerHasItems = false;

  list.items.forEach(item => {
    if (item.isHeader) {
      if (pendingHeader && headerHasItems) result.push(pendingHeader);
      else if (pendingHeader && !headerHasItems) { /* skip */ }
      pendingHeader = item;
      headerHasItems = false;
    } else {
      if (visibleSet.has(item.id)) {
        if (pendingHeader) {
          result.push(pendingHeader);
          pendingHeader = null;
          headerHasItems = false;
        }
        headerHasItems = true;
        result.push(item);
      }
    }
  });
  if (pendingHeader && headerHasItems) result.push(pendingHeader);
  return result;
}

/* ---- Progress ---- */
function renderProgress() {
  const allTasks   = lists.flatMap(l => taskItems(l));
  const doneTasks  = allTasks.filter(i => i.done);
  const total      = allTasks.length;
  const done       = doneTasks.length;
  const pct        = total === 0 ? 0 : Math.round((done / total) * 100);
  const circumference = 100.53; // 2π×16

  document.getElementById('stats-label').textContent =
    `${done} of ${total} done`;
  document.getElementById('progress-pct').textContent = pct + '%';

  const fill = document.getElementById('progress-ring-fill');
  const offset = circumference - (pct / 100) * circumference;
  fill.style.strokeDashoffset = offset;

  // Color shift: purple → green as it fills
  if (pct === 100) {
    fill.style.stroke = 'var(--green)';
    fill.style.filter = 'drop-shadow(0 0 6px var(--green))';
  } else {
    fill.style.stroke = 'var(--accent)';
    fill.style.filter = 'drop-shadow(0 0 4px var(--accent))';
  }
}

// ─── Actions ─────────────────────────────────────────────────

function addItem(text) {
  const list = getActiveList();
  if (!list) return;
  list.items.push({ id: uid(), done: false, text: text.trim() });
  save();
  renderAll();
}

function toggleItem(id) {
  const list = getActiveList();
  if (!list) return;
  const item = list.items.find(i => i.id === id);
  if (!item) return;
  item.done = !item.done;
  save();

  // Animate the checkbox instantly, then re-render
  const liEl = document.querySelector(`.task-item[data-id="${id}"]`);
  if (liEl) {
    liEl.classList.toggle('done', item.done);
    const chk = liEl.querySelector('.task-check');
    chk.classList.toggle('checked', item.done);
    chk.setAttribute('aria-checked', item.done);
  }
  renderProgress();
}

function removeItem(id) {
  const list = getActiveList();
  if (!list) return;
  const liEl = document.querySelector(`.task-item[data-id="${id}"]`);
  if (liEl) {
    liEl.classList.add('removing');
    liEl.addEventListener('animationend', () => {
      list.items = list.items.filter(i => i.id !== id);
      save();
      renderAll();
    }, { once: true });
  } else {
    list.items = list.items.filter(i => i.id !== id);
    save();
    renderAll();
  }
}

function clearDone() {
  const list = getActiveList();
  if (!list) return;
  list.items = list.items.filter(i => i.isHeader || !i.done);
  save();
  renderAll();
}

function addList(name) {
  const newList = { id: uid(), name, items: [] };
  lists.push(newList);
  activeListId = newList.id;
  save();
  renderAll();
}

function deleteList(id) {
  if (lists.length === 1) return; // keep at least 1
  lists = lists.filter(l => l.id !== id);
  if (activeListId === id) activeListId = lists[0].id;
  save();
  renderAll();
}

function renameList(id, name) {
  const list = lists.find(l => l.id === id);
  if (list) { list.name = name; save(); renderAll(); }
}

// ─── Modal ───────────────────────────────────────────────────

let modalMode   = 'rename'; // 'rename' | 'new'
let modalListId = null;

function openModal(listId) {
  const overlay = document.getElementById('modal-overlay');
  const input   = document.getElementById('modal-input');
  const title   = document.getElementById('modal-title');
  if (listId) {
    modalMode   = 'rename';
    modalListId = listId;
    title.textContent = 'Rename list';
    input.value = lists.find(l => l.id === listId)?.name || '';
  } else {
    modalMode   = 'new';
    modalListId = null;
    title.textContent = 'New list';
    input.value = '';
  }
  overlay.hidden = false;
  input.focus();
  input.select();
}

function closeModal() {
  document.getElementById('modal-overlay').hidden = true;
}

function confirmModal() {
  const val = document.getElementById('modal-input').value.trim();
  if (!val) return;
  if (modalMode === 'rename') renameList(modalListId, val);
  else addList(val);
  closeModal();
}

// ─── Event listeners ─────────────────────────────────────────

// Add form
document.getElementById('add-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('new-item-input');
  const val   = input.value.trim();
  if (!val) return;
  addItem(val);
  input.value = '';
  input.focus();
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTasks();
  });
});

// Clear done
document.getElementById('clear-done-btn').addEventListener('click', clearDone);

// New list
document.getElementById('new-list-btn').addEventListener('click', () => openModal(null));

// Modal
document.getElementById('modal-cancel').addEventListener('click', closeModal);
document.getElementById('modal-confirm').addEventListener('click', confirmModal);
document.getElementById('modal-overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
});
document.getElementById('modal-input').addEventListener('keydown', e => {
  if (e.key === 'Enter')  confirmModal();
  if (e.key === 'Escape') closeModal();
});

// ─── Init ────────────────────────────────────────────────────

load();
renderAll();
