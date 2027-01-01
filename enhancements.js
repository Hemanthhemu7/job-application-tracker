/* Job Application Tracker v2.0 — Funnel KPIs, Follow-Up Template & Dark Mode */
(function () {
  'use strict';

  function findApps() {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (!k || k.startsWith('jt_v2_')) continue;
      try {
        const v = JSON.parse(localStorage.getItem(k));
        if (Array.isArray(v) && v.some((x) => x && typeof x === 'object' && ('company' in x || 'role' in x || 'status' in x))) {
          return v;
        }
      } catch {}
    }
    return [];
  }

  function renderPanel() {
    let wrap = document.getElementById('jtV2Panel');
    if (!wrap) {
      wrap = document.createElement('section');
      wrap.id = 'jtV2Panel';
      wrap.className = 'jt-v2-panel';
      wrap.setAttribute('aria-label', 'Application Funnel Metrics');
      document.body.insertBefore(wrap, document.body.firstChild);
    }

    const apps = findApps();
    const total = apps.length;
    const interviewing = apps.filter((a) => /interview/i.test(String(a.status || ''))).length;
    const offers = apps.filter((a) => /offer|selected/i.test(String(a.status || ''))).length;
    const rejected = apps.filter((a) => /reject/i.test(String(a.status || ''))).length;
    const conv = total ? Math.round(((interviewing + offers) / total) * 100) : 0;

    wrap.innerHTML = `
      <div class="jt-v2-grid">
        <div class="jt-v2-stat"><small>Total Applied</small><strong>${total}</strong></div>
        <div class="jt-v2-stat"><small>Interviewing</small><strong>${interviewing}</strong></div>
        <div class="jt-v2-stat"><small>Offers</small><strong>${offers}</strong></div>
        <div class="jt-v2-stat"><small>Rejected</small><strong>${rejected}</strong></div>
        <div class="jt-v2-stat"><small>Conversion Rate</small><strong>${conv}%</strong></div>
      </div>
      <div class="jt-v2-actions">
        <button type="button" class="jt-v2-btn" id="jtCopyFollowup">Copy Follow-Up Email Template</button>
        <button type="button" class="jt-v2-btn secondary" id="jtToggleTheme">🌙 Toggle Dark Mode</button>
      </div>
    `;

    wrap.querySelector('#jtCopyFollowup').addEventListener('click', async () => {
      const tpl =
        'Subject: Following Up on My Application — [Role Title]\n\n' +
        'Hi [Hiring Manager Name],\n\n' +
        'I hope you are doing well. I recently applied for the [Role Title] position at [Company Name] ' +
        'and wanted to briefly reaffirm my interest. You can view my live portfolio at https://hemanthhemu7.github.io.\n\n' +
        'Thank you for your time and consideration!\n\nBest regards,\nHemanth M';
      try {
        await navigator.clipboard.writeText(tpl);
        wrap.querySelector('#jtCopyFollowup').textContent = '✓ Copied Email Template!';
        setTimeout(() => { wrap.querySelector('#jtCopyFollowup').textContent = 'Copy Follow-Up Email Template'; }, 2000);
      } catch {
        window.prompt('Copy this follow-up template:', tpl);
      }
    });

    wrap.querySelector('#jtToggleTheme').addEventListener('click', () => {
      const dark = document.documentElement.classList.toggle('jt-dark');
      localStorage.setItem('jt_v2_theme', dark ? 'dark' : 'light');
    });
  }

  function boot() {
    if (localStorage.getItem('jt_v2_theme') === 'dark') document.documentElement.classList.add('jt-dark');
    renderPanel();
    document.addEventListener('click', () => setTimeout(renderPanel, 120));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
