/* Pure parser: no DOM. Runs in the browser and in Node. */
(function (root) {
const STATES = {AN:'Andaman and Nicobar Islands',AP:'Andhra Pradesh',AR:'Arunachal Pradesh',AS:'Assam',BR:'Bihar',CH:'Chandigarh',CT:'Chhattisgarh',CG:'Chhattisgarh',DN:'Dadra and Nagar Haveli',DD:'Daman and Diu',DL:'Delhi',GA:'Goa',GJ:'Gujarat',HR:'Haryana',HP:'Himachal Pradesh',JK:'Jammu and Kashmir',JH:'Jharkhand',KA:'Karnataka',KL:'Kerala',LA:'Ladakh',LH:'Ladakh',LD:'Lakshadweep',MP:'Madhya Pradesh',MH:'Maharashtra',MN:'Manipur',ML:'Meghalaya',MZ:'Mizoram',NL:'Nagaland',OR:'Odisha',OD:'Odisha',PY:'Puducherry',PB:'Punjab',RJ:'Rajasthan',SK:'Sikkim',TN:'Tamil Nadu',TG:'Telangana',TS:'Telangana',TR:'Tripura',UP:'Uttar Pradesh',UR:'Uttarakhand',UK:'Uttarakhand',WB:'West Bengal'};
const TYPES = {PLC:'Public limited company',PTC:'Private limited company',OPC:'One person company',GOI:'Union government company',SGC:'State government company',NPL:'Not for profit company (Section 8)',FTC:'Private subsidiary of a foreign company',FLC:'Public financial lease company',GAP:'General association, public',GAT:'General association, private',ULL:'Public company with unlimited liability',ULT:'Private company with unlimited liability'};
/* [name, start, end] of the six CIN fields */
const FIELDS = [['Listing',0,1],['Industry',1,6],['State',6,8],['Year',8,12],['Type',12,15],['Number',15,21]];

const clean = s => String(s).toUpperCase().replace(/[\s\u200B\uFEFF"'`]/g,'').replace(/[‐-―−]/g,'-').replace(/^[,;:.]+|[,;:.]+$/g,'');
const range = (a,b) => Array.from({length:b-a},(_, i)=>a+i);

function parseLLP(id) {
  const r = {id, kind:'llp', errors:[], warnings:[], bad:[]};
  if (/^[A-Z]{3}-\d{4}$/.test(id)) return Object.assign(r,{valid:true,listed:false});
  r.valid = false;
  if (/^[A-Z]{3}\d{4}$/.test(id)) { r.errors.push('The hyphen is missing between the 3 letters and the 4 digits.'); r.suggestion = id.slice(0,3)+'-'+id.slice(3); return r; }
  const [head, ...rest] = id.split('-'), tail = rest.join('-');
  if (!/^[A-Z]{3}$/.test(head)) r.errors.push(`Before the hyphen there must be exactly 3 letters. Found “${head}”.`);
  if (!/^\d{4}$/.test(tail)) r.errors.push(`After the hyphen there must be exactly 4 digits. Found “${tail}”.`);
  r.bad = range(0,id.length).filter(i => i<3 ? !/[A-Z]/.test(id[i]) : i===3 ? id[i]!=='-' : i>7 || !/\d/.test(id[i]));
  return r;
}

/* Offer a fix when O/0 or I/1 were mixed up */
function repair(id) {
  if (id.length !== 21) return null;
  const digit = i => (i>0&&i<6) || (i>7&&i<12) || i>14;
  const out = [...id].map((c,i) => digit(i) ? ({O:'0',I:'1'}[c]||c) : ({'0':'O','1':'I'}[c]||c)).join('');
  return out !== id ? out : null;
}

function parseCIN(id, now, fix=true) {
  const r = {id, kind:'company', errors:[], warnings:[], bad:[]};
  const fail = (msg,a,b) => { r.errors.push(msg); if (a!==undefined) r.bad.push(...range(a,Math.min(b,id.length))); };
  const [listing,industry,state,year,type,number] = FIELDS.map(f => id.slice(f[1],f[2]));
  if (id.length !== 21) fail(`A CIN has 21 characters. This has ${id.length}, so ${id.length<21 ? (21-id.length)+' missing' : (id.length-21)+' extra'}.`);
  const odd = range(0,id.length).filter(i => !/[A-Z0-9]/.test(id[i]));
  if (odd.length) { fail(`Only letters and digits are allowed. Remove “${[...new Set(odd.map(i=>id[i]))].join(' ')}”.`); r.bad.push(...odd); }
  if (id.length === 21) {
    if (!/^[LU]$/.test(listing)) fail(`Character 1 must be L (listed) or U (unlisted), not “${listing}”.`,0,1);
    if (!/^\d{5}$/.test(industry)) fail(`Characters 2 to 6 (industry code) must be 5 digits, not “${industry}”.`,1,6);
    if (!STATES[state]) fail(`Characters 7 and 8: “${state}” is not a state or union territory code.`,6,8);
    if (!/^\d{4}$/.test(year)) fail(`Characters 9 to 12 (year) must be 4 digits, not “${year}”.`,8,12);
    else if (+year < 1850 || +year > now) fail(`Year of incorporation ${year} is ${+year>now?'in the future':'too early to be real'}.`,8,12);
    if (!TYPES[type]) fail(`Characters 13 to 15: “${type}” is not a known company type.`,12,15);
    if (!/^\d{6}$/.test(number)) fail(`Characters 16 to 21 (registration number) must be 6 digits, not “${number}”.`,15,21);
  }
  r.valid = !r.errors.length;
  if (r.valid) {
    Object.assign(r,{listed:listing==='L', industry, state:STATES[state], year:+year, type:TYPES[type], regno:number});
    if (r.listed && ['PTC','OPC','FTC','ULT','GAT'].includes(type)) r.warnings.push('Marked listed, but the type is private. Confirm on the MCA portal.');
    if (type==='OPC' && +year<2014) r.warnings.push('One person companies began in 2014. This may be a conversion; confirm on the MCA portal.');
    if (number==='000000') r.warnings.push('Registration number is all zeros, which is unlikely to be real.');
  } else if (fix) {
    const s = repair(id);
    if (s && parseCIN(s,now,false).valid) r.suggestion = s;
  }
  return r;
}

function parse(raw, now = new Date().getFullYear()) {
  const id = clean(raw);
  if (/^F\d{5}$/.test(id)) return {id,kind:'unknown',valid:false,bad:[],warnings:[],errors:['This looks like an FCRN (foreign company). This tool reads only CINs and LLPINs.']};
  if (id.includes('-') && id.length < 15 || /^[A-Z]{3}\d{4}$/.test(id)) return parseLLP(id);
  if (/^[LU0-9]/.test(id) && id.length > 9) return parseCIN(id, now);
  return {id,kind:'unknown',valid:false,bad:[],warnings:[],errors:['Not a CIN or an LLPIN. A CIN has 21 characters starting with L or U. An LLPIN looks like AAA-1234.']};
}

const ID = /^([LU][A-Z0-9]{20}|[A-Z]{3}-\d{4})$/;
/* One entry per line. If a pasted row also has names or numbering, pick out the identifiers. */
function parseList(text, now) {
  const seen = new Map(), out = [];
  text.split(/\r\n|\r|\n/).forEach((line, n) => {
    if (!clean(line)) return;
    const found = line.split(/[\s,;|]+/).map(clean).filter(t => ID.test(t));
    (found.length ? found : [line.replace(/^\s*\d+[.)]\s+/,'')]).forEach(t => {
      const r = parse(t, now); r.line = n+1;
      if (seen.has(r.id)) r.warnings.push(`Repeat of line ${seen.get(r.id)}.`); else seen.set(r.id, n+1);
      out.push(r);
    });
  });
  return out;
}

const api = {parse, parseList, FIELDS, STATES, TYPES};
if (typeof module !== 'undefined') module.exports = api; else root.CIN = api;
})(this);
