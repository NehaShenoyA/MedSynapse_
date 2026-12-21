// app.js — enhanced Mentora interactive logic
document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const landing = document.getElementById('landing');
    const appShell = document.getElementById('appShell');
    const loginForm = document.getElementById('loginForm');
    const demoBtn = document.getElementById('demoBtn');
    const getStartedBtn = document.getElementById('getStartedBtn');
    const loginAsGuest = document.getElementById('loginAsGuest');
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const closeSettings = document.getElementById('closeSettings');
    const chatBtn = document.getElementById('chatBtn');
    const chatbot = document.getElementById('chatbot');
    const closeChat = document.getElementById('closeChat');
    const chatForm = document.getElementById('chatForm');
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const toggleMode = document.getElementById('toggleMode') || document.getElementById('viewFullPage');
    const features = document.querySelectorAll('.feature');
    const composeBtn = document.querySelector('.compose');
    const composeModal = document.getElementById('composeModal');
    const closeCompose = document.getElementById('closeCompose');
    const saveTask = document.getElementById('saveTask');
    const searchInput = document.getElementById('searchInput');
    const searchHints = document.getElementById('searchHints');
    const profileBubble = document.getElementById('profileBubble');
    const toastRoot = document.getElementById('toastRoot');
    const dashboardContent = document.getElementById('dashboardContent');

    const DEMO_EMAIL = 'user@mentora.test';
    const DEMO_PASS = 'password123';

    // theme handling
    const themeTiles = document.querySelectorAll('.theme-tile');
    const savedTheme = localStorage.getItem('selectedTheme') || 'space';
    document.body.classList.add(`theme-${savedTheme}`);
    themeTiles.forEach(tile => {
        if (tile.dataset.theme === savedTheme) tile.classList.add('active');
        tile.addEventListener('click', () => {
            const theme = tile.dataset.theme;
            document.body.classList.remove('theme-space', 'theme-ocean', 'theme-pearl');
            document.body.classList.add(`theme-${theme}`);
            localStorage.setItem('selectedTheme', theme);
            themeTiles.forEach(t => t.classList.remove('active'));
            tile.classList.add('active');
            showToast(`Theme: ${theme}`);
        });
    });

    // toast helper
    function showToast(text, duration = 2200) {
        const t = document.createElement('div');
        t.className = 'mini-toast';
        t.textContent = text;
        t.style.padding = '10px 14px';
        t.style.borderRadius = '10px';
        t.style.background = 'linear-gradient(90deg,#a176ff,#6ef0ff)';
        t.style.color = '#041022';
        t.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        toastRoot.appendChild(t);
        setTimeout(() => { t.style.opacity = '0';
            t.style.transform = 'translateY(8px)'; }, duration - 300);
        setTimeout(() => t.remove(), duration);
    }

    // typed tagline
    const typedEl = document.getElementById('taglineTyped');
    const phrases = ['Learn • Build • Excel', 'Study • Collab • Develop', 'Focus • Practice • Succeed'];
    let pIndex = 0,
        cIndex = 0,
        forward = true;

    function tick() {
        const current = phrases[pIndex];
        if (forward) {
            cIndex++;
            typedEl.textContent = current.slice(0, cIndex);
            if (cIndex >= current.length) { forward = false;
                setTimeout(tick, 1200); return; }
        } else {
            cIndex--;
            typedEl.textContent = current.slice(0, cIndex);
            if (cIndex <= 0) { forward = true;
                pIndex = (pIndex + 1) % phrases.length;
                setTimeout(tick, 350); return; }
        }
        setTimeout(tick, forward ? 60 : 30);
    }
    tick();
const infoTankData = {
  Maths: {
    pdfs: ["Algebra.pdf", "Calculus.pdf"],
    notes: ["Trigonometry_Notes.pdf"],
    videos: ["https://youtube.com/watch?v=maths1"],
    qbs: ["Maths_QB_Midsem.pdf"]
  },
  Physics: {
    pdfs: ["Mechanics.pdf"],
    notes: ["Optics_Notes.pdf"],
    videos: ["https://youtube.com/watch?v=physics1"],
    qbs: ["Physics_QB.pdf"]
  },
  Chemistry: {
    pdfs: ["Organic.pdf"],
    notes: ["Reactions_Notes.pdf"],
    videos: ["https://youtube.com/watch?v=chem1"],
    qbs: ["Chem_QB.pdf"]
  }
};

    // initials helper
    function extractInitials(email) {
        const name = email.split('@')[0].replace(/[._]/g, ' ').split(' ');
        if (name.length === 1) return (name[0][0] || 'U').toUpperCase();
        return ((name[0][0] || 'U') + (name[1][0] || 'R')).toUpperCase();
    }

    function openApp(user) {
        landing.style.display = 'none';
        appShell.style.display = 'grid';
        appShell.removeAttribute('aria-hidden');
        if (user && user.name) profileBubble.textContent = user.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
        document.getElementById('content').focus();
    }

    function openAppAsGuest() { openApp({ name: 'Guest' });
        showToast('Continuing as Guest'); }

    // login handling
    loginForm && loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const pass = document.getElementById('loginPass').value.trim();
        if (email === DEMO_EMAIL && pass === DEMO_PASS) {
            openApp({ name: 'Demo User', email });
            showToast('Signed in as Demo User');
            loadDashboard('home');
        } else if (email && pass) {
            openApp({ name: extractInitials(email), email });
            showToast('Signed in (demo)');
            loadDashboard('home');
        } else showToast('Please enter email and password');
    });
    demoBtn && demoBtn.addEventListener('click', () => {
        document.getElementById('loginEmail').value = DEMO_EMAIL;
        document.getElementById('loginPass').value = DEMO_PASS;
        document.getElementById('loginEmail').focus();
        showToast('Demo credentials filled');
    });
    loginAsGuest && loginAsGuest.addEventListener('click', (e) => { e.preventDefault();
        openAppAsGuest();
        loadDashboard('home'); });

    // settings modal
    settingsBtn && settingsBtn.addEventListener('click', () => {
        settingsModal.style.display = 'flex';
        settingsModal.removeAttribute('aria-hidden');
        const first = settingsModal.querySelector('input, button, [tabindex]');
        if (first) first.focus();
    });
    closeSettings && closeSettings.addEventListener('click', () => {
        settingsModal.style.display = 'none';
        settingsModal.setAttribute('aria-hidden', 'true');
    });
    settingsModal && settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) { settingsModal.style.display = 'none';
            settingsModal.setAttribute('aria-hidden', 'true'); }
    });

    // settings tabs
    document.querySelectorAll('.tabs .tab').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tabs .tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const t = btn.dataset.tab;
            document.querySelectorAll('.tab-pane').forEach(p => p.style.display = p.id === t ? 'flex' : 'none');
        });
    });

    // chatbot demo
    chatBtn && chatBtn.addEventListener('click', () => {
        chatbot.style.display = 'flex';
        chatbot.removeAttribute('aria-hidden');
        setTimeout(() => chatInput && chatInput.focus(), 120);
    });
    closeChat && closeChat.addEventListener('click', () => { chatbot.style.display = 'none';
        chatbot.setAttribute('aria-hidden', 'true'); });

    chatForm && chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;
        appendChat(text, 'user');
        chatInput.value = '';
        appendChat('Thinking...', 'system', true);
        setTimeout(() => { replaceSystemReply(simpleReply(text)); }, 700 + Math.random() * 700);
    });

    function appendChat(text, type = 'assistant', isSystem = false) {
        const d = document.createElement('div');
        d.className = 'message' + (type === 'user' ? ' user' : '');
        d.textContent = text;
        if (isSystem) d.dataset.system = '1';
        chatBody.appendChild(d);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function replaceSystemReply(text) {
        const msgs = chatBody.querySelectorAll('.message');
        for (let i = msgs.length - 1; i >= 0; i--) {
            if (msgs[i].dataset && msgs[i].dataset.system === '1') {
                msgs[i].textContent = text;
                delete msgs[i].dataset.system;
                chatBody.scrollTop = chatBody.scrollHeight;
                return;
            }
        }
        appendChat(text, 'assistant');
    }

    function infoTankMarkup() {
  return `
    <section class="infotank">
      <h2>📚 InfoTank</h2>
      <p class="muted">Select a subject to explore resources</p>

      <div class="infotank-grid">
        ${Object.keys(infoTankData).map(sub => `
          <div class="infotank-tile subject-tile" data-subject="${sub}">
            <h3>${sub}</h3>
            <p class="muted small">PDFs • Notes • Videos • QBs</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function subjectDetailMarkup(subject) {
  const data = infoTankData[subject];

  return `
    <section class="infotank">
      <button class="btn btn-ghost back-btn" id="backToSubjects">← Back</button>
      <h2>${subject}</h2>

      <div class="infotank-grid">
        ${resourceTile("📄 PDFs", data.pdfs)}
        ${resourceTile("📝 Notes", data.notes)}
        ${resourceTile("🎥 Videos", data.videos, true)}
        ${resourceTile("❓ Question Bank", data.qbs)}
      </div>
    </section>
  `;
}

function resourceTile(title, items = [], isVideo = false) {
  return `
    <div class="infotank-tile resource-tile">
      <h3>${title}</h3>
      <ul>
        ${items.length === 0
          ? "<li class='muted small'>No resources</li>"
          : items.map(item => `
              <li>
                <a href="${isVideo ? item : '#'}" 
                   target="${isVideo ? '_blank' : '_self'}">
                  ${item}
                </a>
              </li>
            `).join("")}
      </ul>
    </div>
  `;
}

function initInfoTank() {
  const content = document.getElementById("dashboardContent");

  // Subject tile click
  content.addEventListener("click", e => {
    const tile = e.target.closest(".subject-tile");
    if (!tile) return;

    const subject = tile.dataset.subject;
    content.innerHTML = subjectDetailMarkup(subject);
  });

  // Back button
  content.addEventListener("click", e => {
    if (e.target.id === "backToSubjects") {
      content.innerHTML = infoTankMarkup();
    }
  });
}

    function simpleReply(q) {
        const t = q.toLowerCase();
        if (t.includes('hi') || t.includes('hello')) return 'Hey! How can I help you study today?';
        if (t.includes('attendance')) return 'Open MarkMe > Mark Attendance. Enable auto-mark in Settings.';
        if (t.includes('question') || t.includes('calculus')) return 'Try splitting calculus into: limits, derivatives, integrals. Use 25-min sprints.';
        return 'Nice question — break tasks into short sprints and track progress. Want tips for study plans?';
    }

    // toggle full page / dashboard
    (toggleMode) && (toggleMode.addEventListener('click', () => {
        const isLanding = landing && landing.style.display !== 'none';
        if (isLanding) { openApp({ name: 'Guest' });
            showToast('Switched to Dashboard');
            loadDashboard('home'); } else { appShell.style.display = 'none';
            appShell.setAttribute('aria-hidden', 'true');
            landing.style.display = 'flex';
            showToast('Returned to Landing'); }
    }));

    // features click — loads inner dashboards
    features.forEach(f => {
        f.addEventListener('click', () => {
            const feat = f.dataset.feat || 'feature';
            showToast(`Opened ${feat}`);
            loadDashboard(feat);
            f.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 });
        });
        f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault();
                f.click(); } });
    });

    // compose modal
    composeBtn && composeBtn.addEventListener('click', () => {
        composeModal.style.display = 'flex';
        composeModal.style.opacity = '0';
        composeModal.style.transform = 'translateY(20px)';
        setTimeout(() => { composeModal.style.transition = 'all .25s ease';
            composeModal.style.opacity = '1';
            composeModal.style.transform = 'translateY(0)';
            document.getElementById('taskTitle').focus(); }, 10);
    });
    closeCompose && closeCompose.addEventListener('click', () => {
        composeModal.style.transition = 'all .2s ease';
        composeModal.style.opacity = '0';
        composeModal.style.transform = 'translateY(20px)';
        setTimeout(() => { composeModal.style.display = 'none'; }, 200);
    });
    saveTask && saveTask.addEventListener('click', () => {
    const t = document.getElementById('taskTitle').value.trim();
    if (!t) return showToast('Enter a task');

    // Get existing tasks
    const tasksKey = 'mentora.tasks.v2';
    let tasks = JSON.parse(localStorage.getItem(tasksKey) || '[]');

    // Default priority (can be extended to include a select in Compose modal)
    const pr = document.getElementById('taskPriorityCompose')?.value || 'med';

    // Add task to the beginning
    tasks.unshift({ title: t, done: false, priority: pr });

    // Save back to localStorage
    localStorage.setItem(tasksKey, JSON.stringify(tasks));

    // If DotNow dashboard is open, re-render tasks
    if (document.getElementById('tasksList')) {
        // Reuse DotNow render logic
        const tasksList = document.getElementById('tasksList');
        const taskStats = document.getElementById('taskStats');

        function renderTasks() {
            tasksList.innerHTML = tasks.map((t, i) => `
          <div class="task-item" draggable="true" data-i="${i}">
            <div style="display:flex;gap:12px;align-items:center;">
              <div style="width:8px;height:8px;border-radius:50%;background:${t.done ? 'limegreen':'transparent'};box-shadow:${t.done ? '0 6px 14px rgba(0,255,120,0.12)':''}"></div>
              <div style="text-decoration:${t.done ? 'line-through':'none'}">${t.title}</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <div class="priority-badge ${t.priority === 'high' ? 'priority-high' : (t.priority==='med' ? 'priority-med' : 'priority-low')}">${t.priority.toUpperCase()}</div>
              <button data-i="${i}" class="toggleDone btn small">${t.done? 'Undo':'Done'}</button>
              <button data-i="${i}" class="delTask btn ghost small">Del</button>
            </div>
          </div>
        `).join('');
            taskStats && (taskStats.textContent = `${tasks.length} tasks — ${tasks.filter(t=>t.done).length} done`);
        }
        renderTasks();
    }

    // Hide modal & toast
    composeModal.style.display = 'none';
    showToast(`Saved: ${t}`);

    // Clear input
    document.getElementById('taskTitle').value = '';
});


    // search hints demo
    const hints = ['calculus', 'signals', 'ai ml', 'databases', 'operating systems', 'data structures'];
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.trim().toLowerCase();
            if (!q) { searchHints.style.display = 'none';
                searchHints.setAttribute('aria-hidden', 'true'); return; }
            const filtered = hints.filter(h => h.includes(q)).slice(0, 5);
            if (filtered.length === 0) { searchHints.style.display = 'none';
                searchHints.setAttribute('aria-hidden', 'true'); return; }
            searchHints.innerHTML = filtered.map(s => `<div class="hint-item" role="button" tabindex="0">${s}</div>`).join('');
            searchHints.style.display = 'block';
            searchHints.removeAttribute('aria-hidden');
            document.querySelectorAll('.hint-item').forEach(it => {
                it.addEventListener('click', () => { searchInput.value = it.textContent;
                    searchHints.style.display = 'none';
                    showToast(`Searched for "${it.textContent}"`); });
                it.addEventListener('keydown', (e) => { if (e.key === 'Enter') it.click(); });
            });
        });
        document.addEventListener('click', (e) => { if (!searchHints.contains(e.target) && e.target !== searchInput) searchHints.style.display = 'none'; });
    }

    // keyboard shortcuts
    window.addEventListener('keydown', (e) => {
        const isCtrl = e.ctrlKey || e.metaKey;
        if (isCtrl && (e.key === '?' || (e.key === '/' && e.shiftKey))) {
            e.preventDefault();
            settingsModal.style.display = 'flex';
            settingsModal.removeAttribute('aria-hidden');
        }
        if (e.key === 'Escape') {
            if (settingsModal.style.display === 'flex') { settingsModal.style.display = 'none';
                settingsModal.setAttribute('aria-hidden', 'true'); }
            if (chatbot.style.display === 'flex') { chatbot.style.display = 'none';
                chatbot.setAttribute('aria-hidden', 'true'); }
            if (composeModal.style.display === 'flex') { composeModal.style.display = 'none';
                composeModal.setAttribute('aria-hidden', 'true'); }
        }
    });

    // initial state
    if (landing) landing.style.display = 'flex';
    if (appShell) appShell.style.display = 'none';
    if (settingsModal) settingsModal.style.display = 'none';
    if (chatbot) chatbot.style.display = 'none';
    if (composeModal) composeModal.style.display = 'none';

    // ---------- Inner dashboards (renderer) ----------
    function loadDashboard(key) {
        let html = '';
        switch (key) {
            case 'dotnow':
                html = dotNowMarkup();
                break;
            case 'markme':
                html = markMeMarkup();
                break;
            case 'mentormate':
                html = mentorMateMarkup();
                break;
            case 'batchbridge':
                html = batchBridgeMarkup();
                break;
            case 'clubzone':
                html = clubZoneMarkup();
                break;
            case 'infotank':
                html = infoTankMarkup();
                break;
            case 'smartplay':
                html = smartPlayMarkup();
                break;
            default:
                html = defaultHomeMarkup();
        }
        dashboardContent.innerHTML = html;
        attachDashboardListeners(key);
    }

    function defaultHomeMarkup() {
        return `
      <section class="panel">
        <h3>Question Bank</h3>
        <div class="grid-cards">
          <article class="mail-card card interactive">
            <h4>CS – AI & ML (2025)</h4>
            <p class="muted">ExampleU • PDF • 16 pages</p>
            <div class="card-actions"><button class="btn small">Open</button><button class="btn ghost small">Download</button></div>
          </article>
          <article class="mail-card card interactive">
            <h4>Math – Calculus (2024)</h4>
            <p class="muted">MathHouse • PDF • 12 pages</p>
            <div class="card-actions"><button class="btn small">Open</button><button class="btn ghost small">Download</button></div>
          </article>
        </div>
      </section>
      <aside class="panel side-panel">
        <div class="widget card">
          <h4>Academics</h4>
          <div class="row" style="display:flex;justify-content:space-between"><strong>GPA</strong><span>8.6</span></div>
          <div class="row" style="display:flex;justify-content:space-between"><strong>Semester</strong><span>3</span></div>
        </div>
        <div class="widget card" style="margin-top:12px">
          <h4>Quick Actions</h4>
          <button id="startStudy" class="btn">Start Study Session</button>
          <button id="markAttendance" class="btn">Mark Attendance</button>
        </div>
      </aside>
    `;
    }

    // DotNow: enhanced
    function dotNowMarkup() {
        return `
      <section class="panel">
        <h3>DotNow — Tasks</h3>
        <p class="muted">A creative task list — add, mark done, priority, reorder and export.</p>
        <div style="margin-top:12px;display:flex;gap:8px;align-items:center;">
          <input id="newTaskInput" placeholder="Task title" style="padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.06);width:48%;">
          <select id="taskPriority" style="padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.06);">
            <option value="high">High</option><option value="med">Medium</option><option value="low">Low</option>
          </select>
          <button id="addTaskBtn" class="btn">Add</button>
          <button id="exportTasksBtn" class="btn ghost">Export CSV</button>
        </div>
        <div id="tasksList" class="tasks-list"></div>
      </section>
      <aside class="panel side-panel">
        <div class="widget card">
          <h4>Progress</h4>
          <div id="taskStats">0 tasks</div>
        </div>
      </aside>
    `;
    }

    function markMeMarkup() {
  return `
  <section class="panel">
    <h3>MarkMe — Attendance</h3>
    <p class="muted">Mark attendance with status, calendar & summary</p>

    <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
      
      <select id="subjectSelect" class="input">
  <option value="Maths">Maths</option>
  <option value="DSA">DSA</option>
  <option value="OOPS">OOPS</option>
  <option value="OS">OS</option>
  <option value="DDCO">DDCO</option>
  <option value="WebDev">WebDev</option>
  <option value="GameDev">GameDev</option>
  <option value="SCR">SCR</option>
</select>


      <input type="date" id="datePicker" class="input">

      <div class="status-toggle">
        <button id="presentBtn" class="btn small active">Present</button>
        <button id="absentBtn" class="btn ghost small">Absent</button>
      </div>

      <button id="markHere" class="btn">Save</button>
      <button id="exportAtt" class="btn ghost">Export CSV</button>
    </div>

    <select id="dateDropdown" class="input" style="margin-top:10px;">
      <option value="">View attendance by date</option>
    </select>

    <div id="attList" style="margin-top:12px;"></div>
  </section>

  <aside class="panel side-panel">
    <div class="widget card">
      <h4>Final Attendance</h4>
      <div id="attBubbles" class="bubble-wrap"></div>
    </div>
  </aside>
  `;
}



    // MentorMate
    function mentorMateMarkup() {
        return `
      <section class="panel">
        <h3>MentorMate</h3>
        <p class="muted">Connect with mentors and schedule quick sessions.</p>
        <div class="grid-cards" style="margin-top:12px;">
          <article class="mail-card card">
            <h4>Riya — AI</h4><p class="muted">Availability: Tue/Thu • <small>Slots: 10:00, 16:00</small></p>
            <div class="card-actions"><button class="btn small book-mentor" data-name="Riya">Request Session</button></div>
          </article>
          <article class="mail-card card">
            <h4>Arjun — Web</h4><p class="muted">Availability: Wed/Fri • <small>Slots: 11:00, 15:00</small></p>
            <div class="card-actions"><button class="btn small book-mentor" data-name="Arjun">Request Session</button></div>
          </article>
          <article class="mail-card card">
            <h4>Meera — Placement</h4><p class="muted">Availability: Mon • <small>Slots: 17:00</small></p>
            <div class="card-actions"><button class="btn small book-mentor" data-name="Meera">Request Session</button></div>
          </article>
        </div>

        <div style="margin-top:14px">
          <h4>Meetings</h4>
          <ul>
            <li>Mentor Meet — Friday 4 PM</li>
            <li>Parent-Teacher Interaction — Next Wed 5 PM</li>
          </ul>
        </div>
      </section>
      <aside class="panel side-panel">
        <div class="widget card"><h4>Requests</h4><div id="mentorRequests">No pending requests</div></div>
      </aside>
    `;
    }

    // BatchBridge (no alumni)
    function batchBridgeMarkup() {
  return `
    <section class="batchbridge-screen">

      <h2 class="section-title">🎓 BatchBridge</h2>
      <p class="section-sub">Connect • Learn • Build with Alumni</p>

      <div class="batchbridge-tiles">

        <div class="bb-tile" data-action="connect">
          <div class="bb-icon">🤝</div>
          <h3>Connect Alumni</h3>
          <p>Chat, network & collaborate with seniors</p>
        </div>

        <div class="bb-tile highlight" data-action="projects">
          <div class="bb-icon">🚀</div>
          <h3>Alumni Projects</h3>
          <p>Explore real-world projects built by alumni</p>
        </div>

        <div class="bb-tile" data-action="mentor">
          <div class="bb-icon">🧑‍🎓</div>
          <h3>Mentorship</h3>
          <p>Get guidance from experienced alumni</p>
        </div>

      </div>

      <div id="bbPanel" class="bb-panel hidden"></div>

    </section>
  `;
}


    // ClubZone with toggle
    function clubZoneMarkup() {
        return `
      <section class="panel">
        <h3>ClubZone</h3>
        <p class="muted">Clubs & activities — click to expand details.</p>
        <div style="margin-top:12px;">
          <div class="club" data-id="dance">
            <div class="club-head"><strong>Nrutvam — Dance Club</strong><div><button class="btn small join">Join</button><button class="btn ghost small toggle-club">Details</button></div></div>
            <div class="club-desc"><p class="muted">Contemporary & classical sessions, practice twice a week, showcases each semester.</p></div>
          </div>
          <div class="club" data-id="drama">
            <div class="club-head"><strong>Three Wall Crew — Drama</strong><div><button class="btn small join">Join</button><button class="btn ghost small toggle-club">Details</button></div></div>
            <div class="club-desc"><p class="muted">Workshops on acting, stage design, and seasonal plays.</p></div>
          </div>
          <div class="club" data-id="math">
            <div class="club-head"><strong>Math Club</strong><div><button class="btn small join">Join</button><button class="btn ghost small toggle-club">Details</button></div></div>
            <div class="club-desc"><p class="muted">Problem-solving sessions, contests, and peer tutoring.</p></div>
          </div>
          <div class="club" data-id="events">
            <div class="club-head"><strong>Event Management Club</strong><div><button class="btn small join">Join</button><button class="btn ghost small toggle-club">Details</button></div></div>
            <div class="club-desc"><p class="muted">Plan college events, logistics, and outreach.</p></div>
          </div>
          <div class="club" data-id="under25">
            <div class="club-head"><strong>Under 25 Club</strong><div><button class="btn small join">Join</button><button class="btn ghost small toggle-club">Details</button></div></div>
            <div class="club-desc"><p class="muted">Youth initiatives, entrepreneurship and peer mentorship.</p></div>
          </div>
        </div>
      </section>
      <aside class="panel side-panel"><div class="widget card"><h4>Events</h4><div>No events today</div></div></aside>
    `;
    }

    // InfoTank — student info, scholarships, documents
   
function infoTankMarkup() {
  return `
  <section class="infotank">
    <header class="infotank-header">
      <h2>📚 InfoTank</h2>
      <p class="muted">Click a subject to explore resources</p>
    </header>

    <div class="subject-tiles">
      <div class="subject-tile" onclick="openSubject('maths')">
        <h3>📐 Maths</h3>
        <p class="muted">PDFs • Notes • Videos • QBs</p>
      </div>

      <div class="subject-tile" onclick="openSubject('physics')">
        <h3>⚡ Physics</h3>
        <p class="muted">PDFs • Notes • Videos • QBs</p>
      </div>

      <div class="subject-tile" onclick="openSubject('cs')">
        <h3>💻 Computer Science</h3>
        <p class="muted">PDFs • Notes • Videos • QBs</p>
      </div>
    </div>

    <div id="infoTankInner"></div>
  </section>
  `;
}

// --- Open Resource Type Tiles (PDF / Notes / Videos / QBs) ---
function openSubject(subject) {
  const map = { maths: "📐 Maths", physics: "⚡ Physics", cs: "💻 Computer Science" };

  document.getElementById("infoTankInner").innerHTML = `
    <div class="card infotank-level">
      <button class="btn btn-ghost small" onclick="resetInfoTank()">← Back</button>
      <h3>${map[subject]}</h3>

      <div class="resource-tiles">
        <div class="resource-tile" onclick="openResource('${subject}','pdf')">📘 PDFs</div>
        <div class="resource-tile" onclick="openResource('${subject}','notes')">📄 Notes</div>
        <div class="resource-tile" onclick="openResource('${subject}','videos')">🎥 Videos</div>
        <div class="resource-tile" onclick="openResource('${subject}','qb')">📝 Question Banks</div>
      </div>
    </div>
  `;
}

// --- Files / Modules for Each Subject & Type ---
const demoFiles = {
  maths: {
    pdf: ["Module1.pdf", "Module2.pdf", "Module3.pdf"],
    notes: ["Limits_Notes.pdf", "Differentiation_Notes.pdf"],
    videos: ["Intro_to_Calculus.mp4", "Applications_of_Derivatives.mp4"],
    qb: ["MidSem_QB.pdf", "EndSem_QB.pdf"]
  },
  physics: {
    pdf: ["Mechanics_Module1.pdf", "Thermodynamics_Module2.pdf"],
    notes: ["Mechanics_Notes.pdf", "Thermo_Notes.pdf"],
    videos: ["Newton_Laws.mp4", "Heat_Transfer.mp4"],
    qb: ["MidSem_Physics.pdf", "EndSem_Physics.pdf"]
  },
  cs: {
    pdf: ["DS_Module1.pdf", "DBMS_Module2.pdf"],
    notes: ["DS_Notes.pdf", "DBMS_Notes.pdf"],
    videos: ["Arrays.mp4", "SQL_Basics.mp4"],
    qb: ["MidSem_CS.pdf", "EndSem_CS.pdf"]
  }
};

// --- Open Files for Selected Resource Type ---
function openResource(subject, type) {
  const files = demoFiles[subject][type] || [];
  const list = files.map(f => `
    <div class="file-row">
      <span>${f}</span>
      <div class="actions">
        <button class="icon">👁 View</button>
        <button class="icon">⬇️ Download</button>
      </div>
    </div>
  `).join("");

  document.getElementById("infoTankInner").innerHTML = `
    <div class="card infotank-level">
      <button class="btn btn-ghost small" onclick="openSubject('${subject}')">← Back</button>
      <h3>${type.toUpperCase()}</h3>
      ${list}
    </div>
  `;
}

// --- Reset to Subject Tiles ---
function resetInfoTank() {
  document.getElementById("infoTankInner").innerHTML = "";
}



    function smartPlayMarkup() {
    return `
    <section class="panel">
      <h3>SmartPlay</h3>
      <p class="muted">Micro-games and brain teasers to refresh.</p>

      <!-- TILE VIEW -->
      <div id="smartplayTiles" class="grid-cards" style="margin-top:16px;">
        <article class="card interactive smart-tile" data-game="quiz">
          <h4>🧠 Quick Quiz</h4>
          <p class="muted">Test your basics in seconds</p>
        </article>

        <article class="card interactive smart-tile" data-game="memory">
          <h4>🃏 Memory Flip</h4>
          <p class="muted">Improve focus & recall</p>
        </article>
      </div>

      <!-- GAME VIEW -->
      <div id="smartplayGame" style="display:none;margin-top:16px;">
        <button id="backToTiles" class="btn ghost small">← Back</button>

        <!-- QUIZ -->
        <div id="quizGame" class="card game" style="display:none;margin-top:12px;">
          <h4>Quick Quiz</h4>
          <div id="quizQ" class="muted"></div>
          <div id="quizOpts" class="quiz-options"></div>
        </div>

        <!-- MEMORY -->
        <div id="memoryGame" class="card game" style="display:none;margin-top:12px;">
          <h4>Memory Flip</h4>
          <div id="memoryGrid" class="memory-grid"></div>
          <div id="memoryStatus" class="muted small"></div>
        </div>
      </div>
    </section>

    <aside class="panel side-panel">
      <div class="widget card">
        <h4>Streak</h4>
        <div>3 days</div>
      </div>
    </aside>
    `;
}


    // Attach listeners for dashboard-specific controls
    function attachDashboardListeners(key) {
        // DOTNOW
        if (key === 'dotnow') {
            const tasksKey = 'mentora.tasks.v2';
            let tasks = JSON.parse(localStorage.getItem(tasksKey) || '[]');
            const tasksList = document.getElementById('tasksList');
            const taskStats = document.getElementById('taskStats');

 function renderTasks() {
    // Sort the tasks array itself by priority
    const priorityOrder = { high: 3, med: 2, low: 1 };
    tasks.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);

    tasksList.innerHTML = tasks.map((t, i) => `
      <div class="task-item" draggable="true" data-i="${i}">
        <div style="display:flex;gap:12px;align-items:center;">
          <div style="width:8px;height:8px;border-radius:50%;background:${t.done ? 'limegreen':'transparent'};box-shadow:${t.done ? '0 6px 14px rgba(0,255,120,0.12)':''}"></div>
          <div style="text-decoration:${t.done ? 'line-through':'none'}">${t.title}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <div class="priority-badge ${t.priority === 'high' ? 'priority-high' : (t.priority==='med' ? 'priority-med' : 'priority-low')}">${t.priority.toUpperCase()}</div>
          <button data-i="${i}" class="toggleDone btn small">${t.done? 'Undo':'Done'}</button>
          <button data-i="${i}" class="delTask btn ghost small">Del</button>
        </div>
      </div>
    `).join('');

    taskStats && (taskStats.textContent = `${tasks.length} tasks — ${tasks.filter(t=>t.done).length} done`);

    // Save sorted tasks back to localStorage
    localStorage.setItem('mentora.tasks.v2', JSON.stringify(tasks));
}


            renderTasks();

            document.getElementById('addTaskBtn').addEventListener('click', () => {
    const val = document.getElementById('newTaskInput').value.trim();
    const pr = document.getElementById('taskPriority').value || 'med';
    if (!val) return showToast('Enter a task');

    tasks.push({ title: val, done: false, priority: pr });  // ✅ push instead of unshift
    localStorage.setItem(tasksKey, JSON.stringify(tasks));
    document.getElementById('newTaskInput').value = '';
    renderTasks();  // will sort tasks by priority
    showToast('Task added');
            });

            document.getElementById('exportTasksBtn').addEventListener('click', () => {
                if (tasks.length === 0) return showToast('No tasks to export');
                const csv = tasks.map(t => `"${t.title.replace(/"/g,'""')}",${t.priority},${t.done}`).join('\n');
                const blob = new Blob([csv], { type: 'text/csv' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'tasks.csv';
                a.click();
                URL.revokeObjectURL(url);
                showToast('Exported tasks.csv');
            });

            // delegate
            tasksList.addEventListener('click', (e) => {
                const t = e.target;
                if (t.matches('.toggleDone')) {
                    const i = Number(t.dataset.i);
                    tasks[i].done = !tasks[i].done;
                    localStorage.setItem(tasksKey, JSON.stringify(tasks));
                    renderTasks();
                }
                if (t.matches('.delTask')) {
                    const i = Number(t.dataset.i);
                    tasks.splice(i, 1);
                    localStorage.setItem(tasksKey, JSON.stringify(tasks));
                    renderTasks();
                }
            });

            // lightweight drag reorder
            let dragIndex = null;
            tasksList.addEventListener('dragstart', (e) => { const item = e.target.closest('.task-item'); if (!item) return;
                dragIndex = Number(item.dataset.i);
                e.dataTransfer.effectAllowed = 'move'; });
            tasksList.addEventListener('dragover', (e) => { e.preventDefault(); const over = e.target.closest('.task-item'); if (!over) return;
                over.style.boxShadow = 'inset 0 0 0 2px rgba(255,255,255,0.04)'; });
            tasksList.addEventListener('dragleave', (e) => { const over = e.target.closest('.task-item'); if (over) over.style.boxShadow = ''; });
            tasksList.addEventListener('drop', (e) => {
                e.preventDefault();
                const over = e.target.closest('.task-item');
                if (!over) return;
                const toIndex = Number(over.dataset.i);
                if (dragIndex === null || isNaN(toIndex)) return;
                const [moved] = tasks.splice(dragIndex, 1);
                tasks.splice(toIndex, 0, moved);
                localStorage.setItem(tasksKey, JSON.stringify(tasks));
                renderTasks();
                dragIndex = null;
            });
        }

        // MARKME
        if (key === 'markme') {
  const attKey = 'mentora.attendance.v4';
  let att = JSON.parse(localStorage.getItem(attKey) || '[]');

  const attList = document.getElementById('attList');
  const bubbles = document.getElementById('attBubbles');
  const datePicker = document.getElementById('datePicker');
  const dateDropdown = document.getElementById('dateDropdown');

  let status = 'present';

  datePicker.value = new Date().toISOString().slice(0,10);

  // Status toggle
  document.getElementById('presentBtn').onclick = () => {
    status = 'present';
    document.getElementById('presentBtn').classList.add('active');
    document.getElementById('absentBtn').classList.remove('active');
  };

  document.getElementById('absentBtn').onclick = () => {
    status = 'absent';
    document.getElementById('absentBtn').classList.add('active');
    document.getElementById('presentBtn').classList.remove('active');
  };

  function populateDateDropdown() {
    const dates = [...new Set(att.map(a => a.date))];
    dateDropdown.innerHTML =
      `<option value="">View attendance by date</option>` +
      dates.map(d => `<option value="${d}">${d}</option>`).join('');
  }

  function renderAtt(date) {
    const d = date || datePicker.value;
    const records = att.filter(a => a.date === d);

    attList.innerHTML = records.map(r => `
      <div class="card small">
        ${r.subject} — 
        <strong style="color:${r.status==='present'?'#6f6':'#f66'}">
          ${r.status.toUpperCase()}
        </strong>
      </div>
    `).join('') || `<div class="muted">No records for this date</div>`;

    renderBubbles();
  }

  function renderBubbles() {
    const stats = {};

    att.forEach(a => {
      if (!stats[a.subject]) {
        stats[a.subject] = { present: 0, total: 0 };
      }
      stats[a.subject].total++;
      if (a.status === 'present') stats[a.subject].present++;
    });

    bubbles.innerHTML = Object.entries(stats).map(([sub, s]) => {
      const percent = Math.round((s.present / s.total) * 100);
      const ok = percent >= 75;

      return `
        <div class="att-bubble ${ok ? 'ok' : 'risk'}">
          <strong>${sub}</strong>
          <div>${s.present} / ${s.total}</div>
          <span>${percent}%</span>
          <small>${ok ? 'Eligible' : 'At Risk'}</small>
        </div>
      `;
    }).join('');
  }

  document.getElementById('markHere').onclick = () => {
    const subject = document.getElementById('subjectSelect').value;
    const date = datePicker.value;

    att.push({ subject, date, status });

    localStorage.setItem(attKey, JSON.stringify(att));
    populateDateDropdown();
    renderAtt(date);
    showToast(`${subject}: ${status.toUpperCase()}`);
  };

  document.getElementById('exportAtt').onclick = () => {
    if (!att.length) return showToast('No attendance data');

    const csv =
      'Date,Subject,Status\n' +
      att.map(a => `${a.date},${a.subject},${a.status}`).join('\n');

    const blob = new Blob([csv], { type:'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'attendance.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  dateDropdown.onchange = () => {
    if (dateDropdown.value) renderAtt(dateDropdown.value);
  };

  populateDateDropdown();
  renderAtt();
}
        if (key === 'smartplay') {
    const tiles = document.getElementById('smartplayTiles');
    const gameView = document.getElementById('smartplayGame');
    const backBtn = document.getElementById('backToTiles');

    const quizGame = document.getElementById('quizGame');
    const memoryGame = document.getElementById('memoryGame');

    // Tile click
    document.querySelectorAll('.smart-tile').forEach(tile => {
        tile.addEventListener('click', () => {
            tiles.style.display = 'none';
            gameView.style.display = 'block';

            quizGame.style.display = 'none';
            memoryGame.style.display = 'none';

            if (tile.dataset.game === 'quiz') {
                quizGame.style.display = 'block';
                initQuiz();
            } else {
                memoryGame.style.display = 'block';
                initMemory();
            }
        });
    });

    // Back button
    backBtn.addEventListener('click', () => {
        gameView.style.display = 'none';
        tiles.style.display = 'grid';
    });

    function zipGameMarkup() {
  return `
    <section class="zip-game">
      <h2>⚡ Zip Challenge</h2>
      <p class="muted">Tap numbers in ascending order as fast as you can</p>

      <div id="zipGrid" class="zip-grid"></div>

      <div class="zip-info">
        <span>Time: <strong id="zipTime">0</strong>s</span>
        <span>Score: <strong id="zipScore">0</strong></span>
        <button id="startZip" class="btn btn-primary">Start</button>
      </div>
    </section>
  `;
}

function initZipGame() {
  const grid = document.getElementById('zipGrid');
  const timeEl = document.getElementById('zipTime');
  const scoreEl = document.getElementById('zipScore');
  const startBtn = document.getElementById('startZip');

  let current = 1;
  let score = 0;
  let time = 0;
  let timer;

  startBtn.onclick = () => {
    grid.innerHTML = '';
    current = 1;
    score = 0;
    time = 0;
    scoreEl.textContent = 0;
    timeEl.textContent = 0;

    const nums = Array.from({ length: 16 }, (_, i) => i + 1)
      .sort(() => Math.random() - 0.5);

    nums.forEach(n => {
      const cell = document.createElement('div');
      cell.className = 'zip-cell';
      cell.textContent = n;

      cell.onclick = () => {
        if (n === current) {
          cell.classList.add('correct');
          current++;
          score += 10;
          scoreEl.textContent = score;

          if (current > 16) {
            clearInterval(timer);
            alert(`🎉 Completed in ${time}s!`);
          }
        } else {
          cell.classList.add('wrong');
          score -= 5;
          scoreEl.textContent = score;
        }
      };

      grid.appendChild(cell);
    });

    clearInterval(timer);
    timer = setInterval(() => {
      time++;
      timeEl.textContent = time;
    }, 1000);
  };
}

    /* ---------- QUIZ ---------- */
    function initQuiz() {
        const quizQ = document.getElementById('quizQ');
        const quizOpts = document.getElementById('quizOpts');

        const quizBank = [
  // Maths
  { q: 'What is 2 + 2?', opts: ['3', '4', '5', '1'], a: 1 },
  { q: 'Derivative of x²?', opts: ['x', '2x', 'x²', '2'], a: 1 },
  { q: 'Value of π (approx)?', opts: ['2.14', '3.14', '1.14', '4.14'], a: 1 },
  { q: 'Integral of 1 dx?', opts: ['x', '1', '0', 'x²'], a: 0 },
  { q: '10² equals?', opts: ['20', '100', '10', '200'], a: 1 },

  // Computer Science
  { q: 'Binary of decimal 2?', opts: ['01', '10', '11', '00'], a: 1 },
  { q: 'Full form of CPU?', opts: [
      'Central Process Unit',
      'Central Processing Unit',
      'Computer Personal Unit',
      'Control Processing Unit'
    ], a: 1 },
  { q: 'Which is not an OS?', opts: ['Windows', 'Linux', 'Oracle', 'macOS'], a: 2 },

  // Web Development
  { q: 'HTML stands for?', opts: [
      'Hyper Text Markup Language',
      'High Transfer Markup Language',
      'Home Tool Markup Language',
      'Hyperlink Text Mark Language'
    ], a: 0 },
  { q: 'CSS is used for?', opts: [
      'Logic',
      'Styling',
      'Database',
      'Backend'
    ], a: 1 },
    // Programming
  { q: 'Which is a JS framework?', opts: [
      'React',
      'Laravel',
      'Django',
      'Flask'
    ], a: 0 },
  { q: 'Python is a ___ language?', opts: [
      'Low-level',
      'Machine',
      'High-level',
      'Assembly'
    ], a: 2 },

  // Logic / GK
  { q: 'How many days in a leap year?', opts: ['365', '366', '364', '360'], a: 1 },
  { q: 'Fastest land animal?', opts: ['Tiger', 'Cheetah', 'Lion', 'Horse'], a: 1 }
];


        let qidx = Math.floor(Math.random() * quizBank.length);

        function render() {
            const q = quizBank[qidx];
            quizQ.textContent = q.q;
            quizOpts.innerHTML = q.opts.map((o, i) =>
                `<button class="btn small opt" data-i="${i}">${o}</button>`
            ).join('');

            quizOpts.querySelectorAll('.opt').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (+btn.dataset.i === q.a) showToast('Correct!');
                    else showToast('Try again');
                    qidx = (qidx + 1) % quizBank.length;
                    setTimeout(render, 500);
                });
            });
        }
        render();
    }

    /* ---------- MEMORY ---------- */
    function initMemory() {
        const grid = document.getElementById('memoryGrid');
        const status = document.getElementById('memoryStatus');

        const vals = ['A','B','C','D','E','F'];
        const cards = [...vals, ...vals].sort(() => Math.random() - 0.5);

        let open = [];

        grid.innerHTML = cards.map(v =>
            `<div class="mem-card" data-val="${v}">?</div>`
        ).join('');

        status.textContent = '';

        grid.querySelectorAll('.mem-card').forEach(card => {
            card.addEventListener('click', () => {
                if (card.classList.contains('flipped') || open.length === 2) return;

                card.classList.add('flipped');
                card.textContent = card.dataset.val;
                open.push(card);

                if (open.length === 2) {
                    if (open[0].dataset.val === open[1].dataset.val) {
                        open = [];
                        status.textContent = 'Match!';
                        if (!grid.querySelector('.mem-card:not(.flipped)')) {
                            status.textContent = 'You cleared it!';
                        }
                    } else {
                        setTimeout(() => {
                            open.forEach(c => {
                                c.classList.remove('flipped');
                                c.textContent = '?';
                            });
                            open = [];
                            status.textContent = '';
                        }, 700);
                    }
                }
            });
        });
    }
}


        // MentorMate listeners
        if (key === 'mentormate') {
            const requestsEl = document.getElementById('mentorRequests');
            dashboardContent.querySelectorAll('.book-mentor').forEach(btn => {
                btn.addEventListener('click', () => {
                    const name = btn.dataset.name || 'Mentor';
                    const reqs = JSON.parse(localStorage.getItem('mentora.mentorReqs') || '[]');
                    reqs.push({ mentor: name, when: new Date().toLocaleString() });
                    localStorage.setItem('mentora.mentorReqs', JSON.stringify(reqs));
                    requestsEl.textContent = `You requested ${name} — ${reqs.length} total`;
                    showToast(`Requested session with ${name}`);
                });
            });
        }

        // Club zone listeners
        if (key === 'clubzone') {
            dashboardContent.querySelectorAll('.toggle-club').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const club = btn.closest('.club');
                    club.classList.toggle('open');
                });
            });
            dashboardContent.querySelectorAll('.join').forEach(b => {
                b.addEventListener('click', () => showToast('Joined club (demo)'));
            });
        }
const panel = document.getElementById("bbPanel");

// Handle tile clicks
document.addEventListener("click", (e) => {
  const tile = e.target.closest(".bb-tile");
  if (!tile) return;

  panel.classList.remove("hidden");

  if (tile.dataset.action === "projects") {
    panel.innerHTML = `
      <h4>🚀 Alumni Projects</h4>
      <ul class="bb-list">
        <li>AI Attendance System — Python, OpenCV</li>
        <li>Smart Campus App — Flutter</li>
        <li>VR Learning Platform — Unity</li>
      </ul>
    `;
  }

  if (tile.dataset.action === "connect") {
    panel.innerHTML = `
      <h4>🤝 Connect with Alumni</h4>
      <div class="alumni-grid">
        <div class="alumni-card">
          <div class="alumni-avatar">AR</div>
          <div class="alumni-info">
            <strong>Anita Raman</strong>
            <span class="muted small">Batch 2028 • AI Engineer</span>
            <div class="skills">Python • OpenCV • ML</div>
          </div>
          <div class="alumni-actions">
            <button class="btn-mini chat">💬 Chat</button>
            <button class="btn-mini connect">🔗 Connect</button>
          </div>
        </div>
        

        <div class="alumni-card">
          <div class="alumni-avatar">SM</div>
          <div class="alumni-info">
            <strong>Sneha Menon</strong>
            <span class="muted small">Batch 2020 • Flutter Dev</span>
            <div class="skills">Flutter • Firebase</div>
          </div>
          <div class="alumni-actions">
            <button class="btn-mini chat">💬 Chat</button>
            <button class="btn-mini connect">🔗 Connect</button>
          </div>
        </div>
      </div>

      <div id="alumniChat" class="alumni-chat hidden">
        <h5>💬 Chat (Demo)</h5>
        <div class="chat-box"></div>
        <input id="chatInput" placeholder="Type a message and press Enter..." />
      </div>
    `;
  }

  if (tile.dataset.action === "mentor") {
    panel.innerHTML = `<h4>🧑‍🎓 Mentorship</h4><p>Book sessions with alumni</p>`;
  }
});

// Delegate chat/connect button clicks
panel.addEventListener("click", (e) => {
  const chatBtn = e.target.closest(".chat");
  const connectBtn = e.target.closest(".connect");

  if (chatBtn) {
    const chatBoxContainer = panel.querySelector("#alumniChat");
    if (chatBoxContainer) chatBoxContainer.classList.toggle("hidden");
  }

  if (connectBtn) {
    alert("Connection request sent!");
  }
});

// Handle sending messages
panel.addEventListener("keydown", (e) => {
  if (e.target.id === "chatInput" && e.key === "Enter") {
    const chatBox = panel.querySelector(".chat-box");
    if (!chatBox) return;
    const msg = e.target.value.trim();
    if (msg === "") return;
    const messageDiv = document.createElement("div");
    messageDiv.textContent = "You: " + msg;
    chatBox.appendChild(messageDiv);
    e.target.value = "";

    // Auto-scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
  }
});
        // InfoTank: no special listeners for now

        // Buttons referencing other dashboards
        dashboardContent.querySelectorAll('[data-open]').forEach(btn => {
            btn.addEventListener('click', () => loadDashboard(btn.dataset.open));
        });

        // Pomodoro example
        const pBtn = document.getElementById('startPomodoro');
        if (pBtn) pBtn.addEventListener('click', () => { showToast('Pomodoro started: 25 mins (demo)'); });

        // join club example already wired

        // quick actions
        const startStudy = document.getElementById('startStudy');
        if (startStudy) startStudy.addEventListener('click', () => { showToast('Study session started');
            loadDashboard('dotnow'); });

        const markAttendance = document.getElementById('markAttendance');
        if (markAttendance) markAttendance.addEventListener('click', () => { loadDashboard('markme');
            showToast('Open MarkMe'); });

        // mark attendance quick action (in default)
        const markAttendanceBtn = document.getElementById('markAttendance');
        if (markAttendanceBtn) markAttendanceBtn.addEventListener('click', () => { loadDashboard('markme'); });

        // attach club toggle for club cards that might be added dynamically
        // (handled above)
    }

    // Try to load default if app already open
    function initAppIfOpen() { if (appShell.style.display !== 'none') loadDashboard('home'); }
    initAppIfOpen();

}); // DOMContentLoaded end
// ---------- Universal Draggable Helper ----------
function makePanelDraggable(panel, header) {
    if (!panel || !header) return;

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    header.style.cursor = 'grab';

    header.addEventListener('mousedown', (e) => {
        isDragging = true;

        const rect = panel.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        // switch from bottom/right → left/top
        panel.style.left = `${rect.left}px`;
        panel.style.top = `${rect.top}px`;
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
        panel.style.position = 'fixed';

        header.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        let left = e.clientX - offsetX;
        let top = e.clientY - offsetY;

        const maxLeft = window.innerWidth - panel.offsetWidth;
        const maxTop = window.innerHeight - panel.offsetHeight;

        panel.style.left = `${Math.max(0, Math.min(left, maxLeft))}px`;
        panel.style.top = `${Math.max(0, Math.min(top, maxTop))}px`;
    });

    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        header.style.cursor = 'grab';
        document.body.style.userSelect = '';
    });
}if (key === "infotank") {
  dashboardContent.innerHTML = infoTankMarkup();
  initInfoTank();
}

document.addEventListener("DOMContentLoaded", () => {

  // ---------- Activate draggable for all panels ----------
  const composeModal = document.getElementById('composeModal');
  const chatbot = document.getElementById('chatbot');
  const settingsModal = document.getElementById('settingsModal');

  // Show settings in bottom-right initially
  if (settingsModal) {
      settingsModal.style.display = 'flex';
      settingsModal.style.position = 'fixed';
      settingsModal.style.bottom = '20px';
      settingsModal.style.right = '20px';
      settingsModal.style.top = 'auto';
      settingsModal.style.left = 'auto';
  }

  makePanelDraggable(composeModal, composeModal?.querySelector('.modal-header'));
  makePanelDraggable(chatbot, chatbot?.querySelector('.chat-header'));
  makePanelDraggable(settingsModal, settingsModal?.querySelector('.modal-header'));


  function makePanelDraggable(panel, header) {
      if (!panel || !header) return;

      let isDragging = false;
      let offsetX = 0;
      let offsetY = 0;

      header.style.cursor = 'grab';

      header.addEventListener('mousedown', (e) => {
          isDragging = true;

          const rect = panel.getBoundingClientRect();
          offsetX = e.clientX - rect.left;
          offsetY = e.clientY - rect.top;

          // Switch from bottom/right → left/top only when dragging starts
          panel.style.left = `${rect.left}px`;
          panel.style.top = `${rect.top}px`;
          panel.style.right = 'auto';
          panel.style.bottom = 'auto';
          panel.style.position = 'fixed';

          header.style.cursor = 'grabbing';
          document.body.style.userSelect = 'none';
      });

      document.addEventListener('mousemove', (e) => {
          if (!isDragging) return;

          let left = e.clientX - offsetX;
          let top = e.clientY - offsetY;

          const maxLeft = window.innerWidth - panel.offsetWidth;
          const maxTop = window.innerHeight - panel.offsetHeight;

          panel.style.left = `${Math.max(0, Math.min(left, maxLeft))}px`;
          panel.style.top = `${Math.max(0, Math.min(top, maxTop))}px`;
      });

      document.addEventListener('mouseup', () => {
          if (!isDragging) return;
          isDragging = false;
          header.style.cursor = 'grab';
          document.body.style.userSelect = '';
      });
  }

});
