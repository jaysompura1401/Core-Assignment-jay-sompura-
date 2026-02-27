
/* ── Live clock ── */
function tick() {
    const n = new Date();
    document.getElementById('clk').textContent =
        [n.getHours(), n.getMinutes(), n.getSeconds()]
            .map(v => String(v).padStart(2, '0')).join(':');
}
tick(); setInterval(tick, 1000);

/* ── Sidebar toggle ── */
function toggleSidebar() {
    document.querySelector('.div1').classList.toggle('collapsed-sb');
}

/* ── People data ── */
const people = [
    { name: 'Ethan Lee', role: 'IT Specialist', tc: 'tc-gray', dots: ['#f97316', '#22c55e', '#3b82f6', '#a855f7'], badge: '⚙️', av: 'men/32' },
    { name: 'Emily Baker', role: 'Marketing Manager', tc: 'tc-blue', dots: ['#f97316', '#22c55e', '#3b82f6', '#a855f7', '#ef4444'], badge: '📊', av: 'women/44' },
    { name: 'Micheal Shaun', role: 'Sales Director', tc: 'tc-orange', dots: ['#f97316', '#22c55e', '#3b82f6', '#a855f7'], badge: '🤝', av: 'men/55' },
    { name: 'Liam Carter', role: 'Product Designer', tc: 'tc-gray', dots: ['#f97316', '#22c55e', '#a855f7'], badge: '✏️', av: 'men/12' },
    { name: 'Grace Kim', role: 'Customer Lead', tc: 'tc-blue', dots: ['#ef4444', '#22c55e', '#3b82f6', '#f97316', '#a855f7', '#f59e0b'], badge: '🌟', av: 'women/61' },
    { name: 'Noah Williams', role: 'Finance Head', tc: 'tc-gray', dots: ['#f97316', '#22c55e', '#3b82f6', '#a855f7'], badge: '🎤', av: 'men/41' },
    { name: 'Isabella Rossi', role: 'Operations Manager', tc: 'tc-green', dots: ['#f97316', '#22c55e', '#3b82f6', '#a855f7'], badge: '📣', av: 'women/74' },
    { name: 'Ava Thompson', role: 'HR Executive', tc: 'tc-gray', dots: ['#f97316', '#22c55e', '#3b82f6', '#a855f7'], badge: '🏢', av: 'women/81' },
    { name: 'James Patel', role: 'Sales Director', tc: 'tc-orange', dots: ['#f97316', '#22c55e', '#3b82f6'], badge: '🤝', av: 'men/67' },
    { name: 'Sophia Chen', role: 'Product Designer', tc: 'tc-gray', dots: ['#22c55e', '#3b82f6', '#a855f7'], badge: '✏️', av: 'women/35' },
    { name: 'Mia Nguyen', role: 'Marketing Lead', tc: 'tc-blue', dots: ['#f97316', '#22c55e', '#a855f7'], badge: '📊', av: 'women/52' },
    { name: 'Lucas Müller', role: 'Finance Analyst', tc: 'tc-gray', dots: ['#f97316', '#3b82f6', '#a855f7'], badge: '🎤', av: 'men/28' },
];

const grid = document.getElementById('grid');
people.forEach(p => {
    const card = document.createElement('div');
    card.className = 'p-card';
    card.innerHTML = `
    <div class="av-wrap">
      <img src="https://randomuser.me/api/portraits/${p.av}.jpg" alt="${p.name}"
           onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(p.name)}&size=82'">
      <div class="av-badge">${p.badge}</div>
    </div>
    <div class="p-name">${p.name}</div>
    <div class="p-title ${p.tc}">${p.role}</div>
    <div class="dots">${p.dots.map(c => `<span class="dot" style="background:${c}"></span>`).join('')}</div>
  `;
    grid.appendChild(card);
});
