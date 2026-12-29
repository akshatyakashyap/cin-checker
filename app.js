/* UI only: reads input, renders results from cin.js */
const $ = s => document.querySelector(s), box = $('#list');
const PAGE = 100, MAX = 20000;
let rows = [], filter = 'all', shown = PAGE;
const SAMPLE = 'L17110MH1973PLC019786\nU72200KA2009PTC049889\nAAA-1234\nU74999DL2O15OPC123456\nL17110XX1973PLC019786\nAAB1234';
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function strip(r) {
  const id = r.id.slice(0,40), bad = new Set(r.bad);
  const chars = (a,b) => [...id.slice(a,b)].map((c,i) => bad.has(a+i) ? `<mark>${esc(c)}</mark>` : esc(c)).join('');
  const more = r.id.length>40 ? '…' : '';
  if (r.kind==='company' && r.id.length===21) return CIN.FIELDS.map(([n,a,b],i) => `<span class="f f${i}" title="${n}">${chars(a,b)}</span>`).join('');
  return `<span>${chars(0,40)}${more}</span>`;
}
function facts(r) {
  if (!r.valid) return '';
  const llp = r.kind==='llp';
  const f = [['Entity', llp?'LLP':'Company'], ['Listing', r.listed?'Listed':'Unlisted'],
    ['State', llp?'Not in an LLPIN':r.state], ['Incorporated', llp?'Not in an LLPIN':r.year],
    ['Company type', llp?'Limited liability partnership':r.type]];
  if (!llp) f.push(['Industry code', r.industry], ['Registration no.', r.regno]);
  return `<dl>${f.map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}
const card = r => `<li class="card ${r.valid?'ok':'no'}">
 <div class="top"><span class="ln">Line ${r.line}${{company:', company',llp:', LLP',unknown:''}[r.kind]}</span><span class="badge">${r.valid?'✓ Valid':'✕ Not valid'}</span></div>
 <p class="id">${strip(r)}</p>
 ${r.errors.length?`<ul class="err">${r.errors.map(e=>`<li>${esc(e)}</li>`).join('')}</ul>`:''}
 ${r.suggestion?`<button class="fix" data-line="${r.line}" data-new="${r.suggestion}">Use ${r.suggestion}</button>`:''}
 ${r.warnings.map(w=>`<p class="warn">${w}</p>`).join('')}${facts(r)}</li>`;

const TESTS = {all:()=>true, valid:r=>r.valid, invalid:r=>!r.valid, company:r=>r.kind==='company', llp:r=>r.kind==='llp'};
const NAMES = {all:'All',valid:'Valid',invalid:'Not valid',company:'Companies',llp:'LLPs'};
function render() {
  const view = rows.filter(TESTS[filter]);
  $('#empty').hidden = rows.length > 0; $('#report').hidden = !rows.length;
  $('#chips').innerHTML = Object.keys(TESTS).map(k => `<button aria-pressed="${k===filter}" data-f="${k}">${NAMES[k]} <b>${rows.filter(TESTS[k]).length}</b></button>`).join('');
  $('#results').innerHTML = view.slice(0,shown).map(card).join('') || '<li class="card">Nothing in this group.</li>';
  $('#more').hidden = view.length <= shown;
  $('#more').textContent = `Show more (${view.length-shown} left)`;
}
function check(scroll) {
  const lines = box.value.split('\n');
  rows = CIN.parseList(lines.slice(0,MAX).join('\n'));
  shown = PAGE; filter = 'all';
  $('#msg').textContent = !box.value.trim() ? 'The box is empty. Paste at least one CIN or LLPIN, or try the sample.'
    : !rows.length ? 'No identifiers found. Put one CIN or LLPIN on each line.'
    : lines.length>MAX ? `Only the first ${MAX.toLocaleString('en-IN')} lines were checked. Split the list to check the rest.`
    : `Checked ${rows.length} ${rows.length===1?'entry':'entries'}.`;
  $('#csvbox').hidden = true;
  render();
  if (scroll && rows.length) $('#report').scrollIntoView({behavior:'smooth'});
}
const count = () => { const n = box.value.split('\n').filter(l=>l.trim()).length; $('#count').textContent = n ? `${n} ${n===1?'line':'lines'}` : 'One per line'; };
function csv() {
  const q = v => { v = String(v ?? ''); if (/^[=+\-@]/.test(v)) v = "'" + v; return `"${v.replace(/"/g,'""')}"`; };
  return [['Line','Identifier','Valid','Entity','Listing','State','Year','Type','Problems','Notes'], ...rows.map(r => [r.line, r.id, r.valid?'Yes':'No',
    {company:'Company',llp:'LLP',unknown:'Unknown'}[r.kind], r.valid?(r.listed?'Listed':'Unlisted'):'', r.state, r.year, r.kind==='llp'&&r.valid?'LLP':r.type, r.errors.join(' '), r.warnings.join(' ')])]
    .map(a => a.map(q).join(',')).join('\r\n');
}

$('#go').onclick = () => check(true);
$('#sample').onclick = () => { box.value = SAMPLE; count(); check(true); };
$('#clear').onclick = () => { box.value = ''; rows = []; count(); $('#msg').textContent=''; render(); box.focus(); };
box.oninput = count;
box.onkeydown = e => { if (e.key==='Enter' && (e.ctrlKey||e.metaKey)) check(true); };
$('#chips').onclick = e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.f; shown = PAGE; render(); } };
$('#more').onclick = () => { shown += PAGE; render(); };
$('#results').onclick = e => {
  const b = e.target.closest('.fix'); if (!b) return;
  const lines = box.value.split('\n'), i = b.dataset.line-1;
  lines[i] = b.dataset.new; box.value = lines.join('\n'); check(false);
};
$('#copy').onclick = async () => {
  const text = csv(), area = $('#csvbox');
  try { await navigator.clipboard.writeText(text); $('#copy').textContent = 'Copied'; setTimeout(()=>$('#copy').textContent='Copy as CSV',2000); }
  catch { area.hidden = false; area.value = text; area.select(); }
};

/* Tagline words light up as they cross into view */
const words = $('#tag').textContent.trim().split(/\s+/);
$('#tag').innerHTML = words.map(w => `<span>${w}</span>`).join(' ');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('on')), {rootMargin:'0px 0px -25% 0px'});
  document.querySelectorAll('#tag span').forEach((s,i) => { s.style.transitionDelay = i*60+'ms'; io.observe(s); });
} else document.querySelectorAll('#tag span').forEach(s => s.classList.add('on'));
count(); render();
