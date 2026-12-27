
/* 原稿（見出し ##・箇条書き・**太字**・`コマンド` だけ）を、このwikiの紙の箱に組む */
window.guideHtml = function (g, esc) {
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
  const block = lines => {
    let out = '', depth = 0;
    const to = d => { while (depth < d) { out += '<ul>'; depth++; } while (depth > d) { out += '</ul>'; depth--; } };
    for (const l of lines) {
      const m = /^( *)- (.*)$/.exec(l);
      if (m) { to(m[1].length >= 2 ? 2 : 1); out += `<li>${inl(m[2])}</li>`; }
      else if (/^\d+\. /.test(l)) { to(1); out += `<li>${inl(l)}</li>`; }
      else if (l.trim()) { to(0); out += `<p>${inl(l.trim())}</p>`; }
    }
    to(0);
    return out;
  };
  const parts = [{h: '', l: []}];
  for (const l of g.body.split('\n')) { if (l.startsWith('## ')) parts.push({h: l.slice(3), l: []}); else parts[parts.length - 1].l.push(l); }
  const intro = block(parts[0].l);
  return `<a class="back" href="#guide">← 遊び方ガイド</a><h1>${esc(g.title)}</h1>${intro ? `<div class="prose guide">${intro}</div>` : ''}
  <div class="guides">${parts.slice(1).map(p => `<div class="box guide"><h3>${inl(p.h)}</h3>${block(p.l)}</div>`).join('')}</div>`;
};
window.guideIndex = function (esc) {
  const G = window.GUIDES, by = {};
  for (const g of G) (by[g.tag] ||= []).push(g);
  const name = {'金策': '進め方・稼ぎ方', 'スキル': '育成・遊び方', '装備': '装備・強化', 'ボス': '戦い'};
  const lead = g => { const t = g.body.split('\n').map(l => l.replace(/^(#+|\s*-|\d+\.) /, '').replace(/[*`]/g, '').trim()).filter(Boolean); return t.find(x => x.length > 14) || t[0] || ''; };
  return `<h1>遊び方ガイド</h1><p class="lead">新しい場所・遊び・仕組みを、要点だけでまとめたページです。Discord の #攻略wiki と同じ内容です。</p>
  ${Object.entries(name).filter(([t]) => by[t]).map(([t, n]) => `<section class="sec"><h2>${n}</h2><div class="grid" style="margin-top:12px">${by[t].map(g => `<a class="card" href="#guide-${g.id}"><h3>${esc(g.title)}</h3><p class="sub" style="margin:0">${esc([...lead(g)].slice(0, 70).join(''))}</p></a>`).join('')}</div></section>`).join('')}`;
};
(() => { const c = document.createElement('style'); c.textContent = `.guides{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:18px;margin-top:18px;align-items:start}
.guide ul{margin:0;padding-left:1.25em}.guide li{margin:3px 0;overflow-wrap:anywhere}.guide li::marker{color:var(--acc)}.guide p{margin:0 0 8px}.guide ul+p,.guide p+ul{margin-top:6px}
.guide code{font-family:"DotGothic16",monospace;background:#eadbb6;padding:0 5px;border-radius:3px}`; document.head.appendChild(c); })();
