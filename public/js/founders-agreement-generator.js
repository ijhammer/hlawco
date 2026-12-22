
(function(){
"use strict";
var app = document.getElementById('genApp');
if(!app) return;
var S = {};            // answers
var step = 0;          // 0 welcome, 1..6 steps, 7 result
// TEMPORARY BOOKING LINK: DLT Law booking page, to be replaced when Yitzy sends the hlawco link
var BOOKING_URL = 'https://calendar.app.google/ZLMRmW5ihTLYB1RF7';

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function val(k){var v=S[k]; if(v==null) return ''; if(Array.isArray(v)) return v.join(', '); return String(v).trim();}
function answered(k){var v=S[k]; if(Array.isArray(v)) return v.length>0; return v!=null && String(v).trim()!=='';}
// value for prompt: blank, "Not sure" or "Not decided" become Not decided
function pv(k, blankText){
  var v=val(k);
  if(!v) return blankText || 'Not decided';
  if(v==='Not sure' || v==='Not decided' || v==='Not decided yet' || v==='Not discussed') return 'Not decided';
  return v;
}
function founderCount(){
  var c=S['1.4']; if(c==='2') return 2; if(c==='3') return 3; if(c==='4') return 4; if(c==='5 or more') return 5; return 2;
}
function fname(i){var n=val('1.5.'+i); return n || ('Founder '+i);}
function founders(){var a=[]; for(var i=1;i<=founderCount();i++) a.push(i); return a;}
function num(x){ if(x==null||String(x).trim()==='') return null; var n=parseFloat(String(x).replace(',','.')); return isNaN(n)?null:n; }
function fmt(n){ return (Math.round(n*100)/100).toString(); }
function equityTotal(){ var t=0, any=false; founders().forEach(function(i){var n=num(S['2.1.'+i]); if(n!=null){t+=n; any=true;}}); return {total:t, any:any}; }
function allEquityFilled(){ return founders().every(function(i){return num(S['2.1.'+i])!=null;}); }

// ---------- field renderers ----------
function q(id, label, inner, opts){
  opts=opts||{};
  return '<div class="gq" data-q="'+id+'"><p class="gq-label"><span class="gq-num">'+id+'</span>'+esc(label)+(opts.optional?' <span class="gq-opt">Optional</span>':'')+'</p>'+inner+'<p class="gq-err" hidden>Please answer this question.</p></div>';
}
function radios(key, options, req){
  var h='<div class="gopts" role="radiogroup">';
  options.forEach(function(o,idx){
    var id='f_'+key.replace(/\./g,'_')+'_'+idx;
    var on = S[key]===o;
    h+='<label class="gopt'+(on?' on':'')+'" for="'+id+'"><input type="radio" id="'+id+'" name="'+key+'" data-key="'+key+'" value="'+esc(o)+'"'+(on?' checked':'')+(req?' data-req="1"':'')+'><span>'+esc(o)+'</span></label>';
  });
  return h+'</div>';
}
function checks(key, options){
  var cur = Array.isArray(S[key])?S[key]:[];
  var h='<div class="gopts">';
  options.forEach(function(o,idx){
    var id='f_'+key.replace(/\./g,'_')+'_'+idx;
    var on = cur.indexOf(o)>=0;
    h+='<label class="gopt'+(on?' on':'')+'" for="'+id+'"><input type="checkbox" id="'+id+'" data-key="'+key+'" data-multi="1" value="'+esc(o)+'"'+(on?' checked':'')+'><span>'+esc(o)+'</span></label>';
  });
  return h+'</div>';
}
function text(key, req, type, ph){
  return '<input class="gin" type="'+(type||'text')+'" data-key="'+key+'" value="'+esc(S[key]||'')+'"'+(req?' data-req="1"':'')+(ph?' placeholder="'+esc(ph)+'"':'')+' aria-label="'+esc(key)+'">';
}
function area(key){
  return '<textarea class="gin gta" data-key="'+key+'" rows="3" aria-label="'+esc(key)+'">'+esc(S[key]||'')+'</textarea>';
}
function perFounder(prefix, render){
  var h='<div class="gpf">';
  founders().forEach(function(i){
    var lab = prefix==='1.5' ? 'Founder '+i : esc(fname(i)) + (val('1.5.'+i)?'':' <span class="gq-opt">(Founder '+i+')</span>');
    h+='<div class="gpf-row"><p class="gpf-name">'+lab+'</p>'+render(i)+'</div>';
  });
  return h+'</div>';
}

// ---------- steps ----------
var STEP_NAMES=['','Company and Founders','Equity and Vesting','Roles and Governance','IP and Confidentiality','Departure and Buyback','Next Steps and Contact'];

function welcome(){
  return '<div class="gcard">'
   +'<h1 class="gh1">Founders Agreement Generator</h1>'
   +'<p class="glede">Answer a few questions about your founding team and get a ready-to-copy prompt for your own AI tool, covering your equity split, vesting, IP, roles, decision-making and leaver terms in one place. It takes about 5 to 8 minutes.</p>'
   +'<div class="gdisc"><p>This generator is an educational tool. It does not provide legal advice, does not create a founders agreement, and using it does not create a lawyer-client relationship. Your answers are turned into the prompt in your browser. Please don\'t include confidential or sensitive personal information.</p></div>'
   +'<label class="gcheck'+(S.ack?' on':'')+'"><input type="checkbox" data-key="ack" data-bool="1"'+(S.ack?' checked':'')+' data-req="1"><span>I understand this is an educational starter, not legal advice.</span></label>'
   +'<p class="gq-err" id="ackErr" hidden>Please confirm this before you start.</p>'
   +'<div class="gnav"><span></span><button type="button" class="gbtn" data-act="start">Start</button></div>'
   +'</div>';
}

function step1(){
  var h='';
  h+=q('1.1','What is your startup called? (Leave blank if it has no name yet)', text('1.1',false), {optional:true});
  h+=q('1.2','Where are you in the company lifecycle?', radios('1.2',['Just an idea','Building, not incorporated','Incorporated','Raising or have raised'],true));
  var other = S['1.3']==='Other' ? '<div class="gcond">'+text('1.3.other',false,'text','Where?')+'</div>' : '';
  h+=q('1.3','Where is the company incorporated, or where do you plan to incorporate?', radios('1.3',['Israel','Delaware (US)','Other US state','UK','EU','Not decided','Other'],true)+other);
  h+=q('1.4','How many founders are there?', radios('1.4',['2','3','4','5 or more'],true));
  h+=q('1.5','Founder names', perFounder('1.5', function(i){ return '<input class="gin" type="text" data-key="1.5.'+i+'" value="'+esc(S['1.5.'+i]||'')+'"'+(i<=2?' data-req="1"':'')+' placeholder="Founder '+i+' name" aria-label="Founder '+i+' name">'; }));
  h+=q('1.6','In which countries are the founders based?', text('1.6',false), {optional:true});
  h+=q('1.7','Is there already a written agreement between the founders?', radios('1.7',['Yes, signed','Draft, not signed','No, only verbal','Not sure'],true));
  return h;
}
function step2(){
  var h='';
  h+=q('2.1','How is equity split today, or how do you plan to split it?', perFounder('2.1', function(i){ return '<div class="gpct"><input class="gin" type="number" inputmode="decimal" min="0" max="100" step="any" data-key="2.1.'+i+'" value="'+esc(S['2.1.'+i]||'')+'" data-req="1" aria-label="Equity percentage for '+esc(fname(i))+'"><span>%</span></div>'; })+'<p class="gtotal" id="eqTotal"></p>');
  h+=q('2.2','How did you decide the split?', radios('2.2',['Equal split','Based on contribution','Based on cash invested','Not decided yet'],true));
  h+=q('2.3','Will founder equity vest over time?', radios('2.3',['Yes','No','Not sure'],true));
  if(S['2.3']==='Yes'){
    h+=q('2.4','Vesting period', radios('2.4',['3 years','4 years','Other'],true));
    h+=q('2.5','Cliff', radios('2.5',['No cliff','6 months','1 year','Other'],true));
  }
  h+=q('2.6','Should founders get credit for time worked before incorporation?', radios('2.6',['Yes','No','Not sure']), {optional:true});
  h+=q('2.7','What happens to vesting if the company is sold?', radios('2.7',['No acceleration','Partial acceleration','Full acceleration','Not sure']), {optional:true});
  return h;
}
function step3(){
  var h='';
  h+=q('3.1',"Each founder's role", perFounder('3.1', function(i){ return '<input class="gin" type="text" data-key="3.1.'+i+'" value="'+esc(S['3.1.'+i]||'')+'" data-req="1" placeholder="For example: CEO, CTO" aria-label="Role of '+esc(fname(i))+'">'; }));
  h+=q('3.2',"Each founder's time commitment", perFounder('3.2', function(i){ var key='3.2.'+i; var opts=['Full time','Part time','Not started yet']; var s='<div class="gopts grow" role="radiogroup">'; opts.forEach(function(o,idx){var id='f_'+key.replace(/\./g,'_')+'_'+idx; var on=S[key]===o; s+='<label class="gopt'+(on?' on':'')+'" for="'+id+'"><input type="radio" id="'+id+'" name="'+key+'" data-key="'+key+'" value="'+esc(o)+'"'+(on?' checked':'')+' data-req="1"><span>'+esc(o)+'</span></label>';}); return s+'</div>'; }));
  h+=q('3.3','Can founders keep other jobs or businesses?', radios('3.3',['Yes','No','Only with the others\' consent','Not discussed','Yes, but only until we raise funds']), {optional:true});
  h+=q('3.4','How are major decisions made?', radios('3.4',['Unanimous','Majority','One founder decides','Board decides','Not decided'],true));
  h+=q('3.5','If the founders are deadlocked, what happens?', radios('3.5',['Casting vote for one founder','Mediation','Outside adviser','Buyout mechanism','Not decided']), {optional:true});
  var extra = (S['3.6']==='Yes'||S['3.6']==='Maybe') ? '<div class="gcond"><p class="gcond-label">Roughly how much of the company is set aside for this? (%)</p><div class="gpct"><input class="gin" type="number" inputmode="decimal" min="0" max="100" step="any" data-key="3.6.pct" value="'+esc(S['3.6.pct']||'')+'" aria-label="Percentage set aside"><span>%</span></div></div>' : '';
  h+=q('3.6','Is there a plan to give equity to advisers or early employees?', radios('3.6',['Yes','No','Maybe'])+extra, {optional:true});
  return h;
}
function step4(){
  var h='';
  h+=q('4.1','Have all founders signed an agreement assigning their IP to the company?', radios('4.1',['Yes','No','Not incorporated yet','Not sure'],true));
  h+=q('4.2','Did any founder create code, designs, or other work for the venture before incorporation?', radios('4.2',['Yes','No','Not sure'],true));
  h+=q('4.3','Is any founder currently employed elsewhere, in active military service or using a university\'s resources?', radios('4.3',['Yes','No','Not sure'],true));
  if(S['4.3']==='Yes') h+=q('4.4','Have you checked that employment or university agreement for IP terms?', radios('4.4',['Yes','No','Not sure'],true));
  h+=q('4.5','Have contractors or freelancers worked on the product?', radios('4.5',['Yes','No'],true));
  if(S['4.5']==='Yes') h+=q('4.6','Did they sign IP assignment agreements?', radios('4.6',['Yes, all','Some','No','Not sure'],true));
  var d = S['4.7']==='Yes' ? '<div class="gcond"><p class="gcond-label">Briefly describe it</p>'+text('4.7.desc',false)+'</div>' : '';
  h+=q('4.7','Does any founder bring in earlier work, tools or IP they want to keep or license?', radios('4.7',['Yes','No','Not sure'])+d, {optional:true});
  return h;
}
function step5(){
  var h='';
  h+=q('5.1','If a founder leaves, what happens to their shares?', radios('5.1',['They keep everything','Unvested shares go back','All shares can be bought back','Not decided'],true));
  h+=q('5.2','Do you want different terms for good leavers and bad leavers?', radios('5.2',['Yes','No','Not sure']), {optional:true});
  h+=q('5.3',"Who can buy a departing founder's shares?", checks('5.3',['The company','The other founders','Not decided']), {optional:true});
  h+=q('5.4','How should the buyback price be set?', radios('5.4',['Price paid','Fair market value','Depends on good or bad leaver','Not decided']), {optional:true});
  h+=q('5.5','What happens if a founder leaves before the company is incorporated?', area('5.5'), {optional:true});
  h+=q('5.6','Should there be non-compete or non-solicit restrictions?', radios('5.6',['Yes','No','Not sure']), {optional:true});
  return h;
}
function step6(){
  var h='';
  h+=q('6.1','Your name', text('6.1',true));
  h+=q('6.2','Your email', text('6.2',true,'email'));
  h+=q('6.3','What would you like next?', radios('6.3',['Just the prompt for now',"I'd like Yitzy to review our answers","I'd like Yitzy to draft our founders agreement"],true));
  h+=q('6.4','Anything else we should know?', area('6.4'), {optional:true});
  h+='<div class="gq" data-q="6.5"><p class="gq-label"><span class="gq-num">6.5</span>Consent</p><label class="gcheck'+(S['6.5']?' on':'')+'"><input type="checkbox" data-key="6.5" data-bool="1"'+(S['6.5']?' checked':'')+' data-req="1"><span>I understand that nothing is sent from this page automatically. If I choose Share with the Hammer &amp; Co. team at the end, my prompt is copied and my email app opens a short draft to yitzy@hlawco.com where I can paste it. It is sent only if I send it. See the privacy notice.</span></label><p class="gq-err" hidden>Please confirm this before continuing.</p></div>';
  return h;
}

function progress(){
  if(step<1||step>6) return '';
  var pct=Math.round(step/6*100);
  return '<div class="gprog"><div class="gprog-top"><span>Step '+step+' of 6</span><span>'+esc(STEP_NAMES[step])+'</span></div><div class="gprog-bar"><span style="width:'+pct+'%"></span></div></div>';
}

function render(scroll){
  var h='';
  if(step===0){ h=welcome(); }
  else if(step>=1&&step<=6){
    var body=[null,step1,step2,step3,step4,step5,step6][step]();
    h=progress()+'<div class="gcard"><h2 class="gh2">'+esc(STEP_NAMES[step])+'</h2>'+body
      +'<p class="gq-err gform-err" id="formErr" hidden>Please answer the highlighted questions.</p>'
      +'<div class="gnav"><button type="button" class="gbtn ghost" data-act="back">Back</button><button type="button" class="gbtn" data-act="next">'+(step===6?'Get my prompt':'Next')+'</button></div></div>';
  } else { h=result(); }
  app.innerHTML=h;
  updateTotal();
  if(scroll!==false){ scrollToPanel(); }
}

function updateTotal(){
  var el=document.getElementById('eqTotal'); if(!el) return;
  var t=equityTotal();
  if(!t.any){ el.textContent='Total: 0%'; el.className='gtotal'; return; }
  if(allEquityFilled() && Math.abs(t.total-100)>0.001){ el.textContent='Your split adds up to '+fmt(t.total)+'%. Please check it adds up to 100%.'; el.className='gtotal warn'; }
  else { el.textContent='Total: '+fmt(t.total)+'%'; el.className='gtotal'+(allEquityFilled()?' ok':''); }
}

// ---------- events ----------
app.addEventListener('input', function(e){
  var t=e.target, k=t.getAttribute('data-key'); if(!k) return;
  if(t.type==='checkbox' && t.getAttribute('data-multi')){
    var cur=Array.isArray(S[k])?S[k].slice():[];
    if(k==='5.3'){
      if(t.checked){ if(t.value==='Not decided') cur=['Not decided']; else { cur=cur.filter(function(x){return x!=='Not decided';}); cur.push(t.value);} }
      else cur=cur.filter(function(x){return x!==t.value;});
      // sync UI
      S[k]=cur;
      app.querySelectorAll('input[data-key="5.3"]').forEach(function(c){ c.checked=cur.indexOf(c.value)>=0; c.parentNode.classList.toggle('on',c.checked); });
    } else {
      if(t.checked) cur.push(t.value); else cur=cur.filter(function(x){return x!==t.value;});
      S[k]=cur; t.parentNode.classList.toggle('on',t.checked);
    }
    return;
  }
  if(t.type==='checkbox'){ S[k]=t.checked; t.parentNode.classList.toggle('on',t.checked); return; }
  S[k]=t.value;
  if(k.indexOf('2.1.')===0) updateTotal();
  var box=t.closest('.gq'); if(box){ box.classList.remove('bad'); var er=box.querySelector('.gq-err'); if(er) er.hidden=true; }
});
app.addEventListener('change', function(e){
  var t=e.target, k=t.getAttribute('data-key'); if(!k) return;
  if(t.type==='radio'){
    S[k]=t.value;
    app.querySelectorAll('input[name="'+k+'"]').forEach(function(r){ r.parentNode.classList.toggle('on', r.checked); });
    var box=t.closest('.gq'); if(box){ box.classList.remove('bad'); var er=box.querySelector('.gq-err'); if(er) er.hidden=true; }
    // conditional questions: re-render current step, keep scroll
    if(['1.3','1.4','2.3','3.6','4.3','4.5','4.7'].indexOf(k)>=0){ var y=window.scrollY; render(false); window.scrollTo(0,y); }
  }
});
app.addEventListener('click', function(e){
  var ph=e.target.closest('[data-booking-placeholder]');
  if(ph){ e.preventDefault(); var n=document.getElementById('bookingPendingNote'); if(n){ n.textContent='Demo note: the booking link for Schedule a call with Yitzy is pending. The button does nothing until the hlawco booking link is added.'; } return; }
  var b=e.target.closest('[data-act]'); if(!b) return;
  var a=b.getAttribute('data-act');
  if(a==='start'){ if(!S.ack){ document.getElementById('ackErr').hidden=false; return; } step=1; render(); }
  else if(a==='back'){ step=Math.max(0,step-1); render(); }
  else if(a==='next'){ if(validate()){ step++; render(); } }
  else if(a==='copy'){ copyPrompt(b); }
  else if(a==='download'){ downloadPrompt(); }
  else if(a==='restart'){ if(confirm('Start again? Your answers in this demo will be cleared.')){ S={}; step=0; render(); } }
  else if(a==='edit'){ step=1; render(); }
  else if(a==='share'){
    b.setAttribute('href', shareMailto());
    var txt=buildPrompt(), msg=document.getElementById('copyMsg');
    function shareDone(ok){ if(msg){ msg.textContent=ok?'Prompt copied. Paste it into the email before you send it.':'Please use Copy prompt, then paste the prompt into the email.'; setTimeout(function(){msg.textContent='';},6000); } }
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){shareDone(true);},function(){shareFallback();}); }
    else shareFallback();
    function shareFallback(){ var ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); var ok=false; try{ok=document.execCommand('copy');}catch(err){} document.body.removeChild(ta); shareDone(ok); }
  }
  else if(a==='collapse'){ document.dispatchEvent(new CustomEvent('gen:collapse')); }
});

function validate(){
  var ok=true, first=null;
  // group required inputs by question box
  var boxes=app.querySelectorAll('.gq');
  boxes.forEach(function(box){
    var reqs=box.querySelectorAll('[data-req]');
    var bad=false;
    var radioNames={};
    reqs.forEach(function(r){
      if(r.type==='radio'){ radioNames[r.name]=true; }
      else if(r.type==='checkbox'){ if(!r.checked) bad=true; }
      else if(r.type==='email'){ if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.value.trim())) bad=true; }
      else { if(r.value.trim()==='') bad=true; }
    });
    Object.keys(radioNames).forEach(function(n){ if(!S[n]) bad=true; });
    box.classList.toggle('bad',bad);
    var er=box.querySelector('.gq-err'); if(er) er.hidden=!bad;
    if(bad){ ok=false; if(!first) first=box; }
  });
  var fe=document.getElementById('formErr'); if(fe) fe.hidden=ok;
  if(first){ var top=first.getBoundingClientRect().top+window.scrollY-100; window.scrollTo({top:Math.max(0,top),behavior:'smooth'}); }
  return ok;
}

// ---------- flags ----------
function flags(){
  var f=[];
  var a17=S['1.7'];
  if(a17==='No, only verbal'||a17==='Not sure') f.push('No written agreement: there is no signed written agreement between the founders yet.');
  if(S['2.3']==='No'||S['2.3']==='Not sure') f.push('No vesting: founder equity does not vest over time, or vesting is not decided.');
  var t=equityTotal();
  if(!allEquityFilled() || Math.abs(t.total-100)>0.001) f.push('Uneven or unchecked split: the equity split does not add up to 100%'+(t.any?' (it adds up to '+fmt(t.total)+'%)':'')+'.');
  var pcts=founders().map(function(i){return num(S['2.1.'+i]);});
  var equal = pcts.every(function(p){return p!=null;}) && pcts.every(function(p){return Math.abs(p-pcts[0])<0.001;});
  if(equal && S['3.5']==='Not decided') f.push('Deadlock risk: the equity split is equal between the founders and there is no agreed way to resolve a deadlock.');
  if(S['4.1']==='No'||S['4.1']==='Not sure') f.push('IP not assigned: not all founders have signed an agreement assigning their IP to the company.');
  if(S['4.2']==='Yes' && S['4.1']!=='Yes') f.push('Pre-incorporation work: a founder created work for the venture before incorporation, and the IP assignment is not confirmed.');
  if(S['4.3']==='Yes' && S['4.4']!=='Yes') f.push('Employer or university IP: a founder is employed elsewhere, in active military service or using a university\'s resources, and the IP terms of that arrangement have not been checked.');
  var a46=S['4.6'];
  if(S['4.5']==='Yes' && (a46==='Some'||a46==='No'||a46==='Not sure')) f.push('Contractor IP: contractors or freelancers worked on the product without confirmed IP assignment agreements from all of them.');
  if(S['5.1']==='They keep everything'||S['5.1']==='Not decided') f.push('Leaver terms missing: what happens to a departing founder\'s shares is not settled.');
  if(S['1.2']==='Raising or have raised' && f.length) f.push('Already raising: Investors usually check these points in diligence, so it is worth closing them before or during the round.');
  return f;
}

// ---------- prompt ----------
function juris(){
  var v=S['1.3'];
  if(!v || v==='Not decided') return 'Not decided';
  if(v==='Other'){ var o=val('1.3.other'); return o||'Other'; }
  return v;
}
function buildPrompt(){
  var L=[];
  L.push('You are helping a startup founding team turn their decisions into a draft founders agreement that they will review with a lawyer.');
  L.push('');
  L.push('Use only the facts listed below. If an answer says "Not decided", "Not sure" or is blank, write [TO DECIDE] in that place and add it to the open points at the end. Do not invent names, percentages, dates, jurisdictions or terms.');
  L.push('');
  L.push('Write the draft in plain English as a founders agreement between the founders named below. Use numbered clauses and short definitions. Include these sections:');
  L.push('1. Parties, and the company or planned company');
  L.push('2. Equity split, and the basis for it');
  L.push('3. Vesting, cliff, vesting start date, credit for work before incorporation, and acceleration on a sale');
  L.push('4. Intellectual property assignment, including work created before incorporation, earlier IP brought in by a founder, employer or university rights, contractors, and open-source software');
  L.push('5. Roles, time commitment, outside work, and founder pay');
  L.push('6. Decision-making and deadlock');
  L.push("7. Departure: good leaver and bad leaver terms, who can buy a departing founder's shares, and how the price is set");
  L.push('8. What happens if a founder leaves before incorporation');
  L.push('9. Confidentiality, and any non-compete or non-solicit terms, noting that enforceability depends on the governing law');
  L.push('10. Adding new founders, advisers or employee equity');
  L.push('11. Governing law and dispute resolution');
  L.push('12. Signature blocks and date');
  L.push('');
  L.push('If the company is not incorporated yet, draft the agreement as a contract between the founders that says the company will adopt it once it is formed.');
  L.push('');
  L.push('Put this line at the top of the draft: "Educational starter draft generated from the founders\' own answers. It is not legal advice and not a signed agreement. Have a lawyer review it before signing."');
  L.push('');
  L.push('After the draft, add "Points to review with a lawyer", covering the flags listed below and any [TO DECIDE] items. Then add "Questions to ask your lawyer", with three to five questions based on the answers.');
  L.push('');
  L.push("Founders' answers:");
  L.push('');
  L.push('Company and founders');
  L.push('- Startup name: '+(val('1.1')||'Not named yet'));
  L.push('- Stage: '+pv('1.2'));
  L.push('- Incorporated or planned place of incorporation: '+juris());
  L.push('- Number of founders: '+pv('1.4'));
  L.push('- Founders: '+founders().map(function(i){return val('1.5.'+i)||('Founder '+i+': Not decided');}).join(', '));
  L.push('- Countries where the founders are based: '+pv('1.6'));
  L.push('- Existing written agreement between the founders: '+pv('1.7'));
  L.push('');
  L.push('Equity and vesting');
  var t=equityTotal();
  L.push('- Equity split: '+founders().map(function(i){var n=num(S['2.1.'+i]); return fname(i)+' '+(n==null?'Not decided':fmt(n)+'%');}).join(', ')+'. Total: '+(allEquityFilled()?fmt(t.total)+'%':'Not decided'));
  L.push('- How the split was decided: '+pv('2.2'));
  L.push('- Founder equity vests over time: '+pv('2.3'));
  if(S['2.3']==='Yes'){
    L.push('- Vesting period: '+pv('2.4'));
    L.push('- Cliff: '+pv('2.5'));
  }
  L.push('- Credit for time worked before incorporation: '+pv('2.6'));
  L.push('- Vesting if the company is sold: '+pv('2.7'));
  L.push('');
  L.push('Roles and governance');
  L.push('- Roles: '+founders().map(function(i){return fname(i)+': '+pv('3.1.'+i);}).join(', '));
  L.push('- Time commitment: '+founders().map(function(i){return fname(i)+': '+pv('3.2.'+i);}).join(', '));
  L.push('- Other jobs or businesses: '+pv('3.3'));
  L.push('- Major decisions: '+pv('3.4'));
  L.push('- Deadlock: '+pv('3.5'));
  var adv=pv('3.6');
  if(S['3.6']==='Yes'||S['3.6']==='Maybe'){ var p=num(S['3.6.pct']); adv+=', about '+(p==null?'Not decided':fmt(p)+'%')+' of the company'; }
  L.push('- Equity for advisers or early employees: '+adv);
  L.push('');
  L.push('IP and confidentiality');
  L.push('- All founders signed an IP assignment to the company: '+pv('4.1'));
  L.push('- Work created for the venture before incorporation: '+pv('4.2'));
  L.push('- A founder employed elsewhere, in active military service, or using a university\'s resources: '+pv('4.3'));
  if(S['4.3']==='Yes') L.push('- That employment or university agreement checked for IP terms: '+pv('4.4'));
  L.push('- Contractors or freelancers worked on the product: '+pv('4.5'));
  if(S['4.5']==='Yes') L.push('- Contractors signed IP assignments: '+pv('4.6'));
  var e47=pv('4.7');
  if(S['4.7']==='Yes') e47+=', '+(val('4.7.desc')||'Not decided');
  L.push('- Earlier work, tools or IP a founder wants to keep or license: '+e47);
  L.push('');
  L.push('Departure and buyback');
  L.push("- If a founder leaves, their shares: "+pv('5.1'));
  L.push('- Different terms for good leavers and bad leavers: '+pv('5.2'));
  L.push("- Who can buy a departing founder's shares: "+pv('5.3'));
  L.push('- Buyback price: '+pv('5.4'));
  L.push('- If a founder leaves before incorporation: '+(val('5.5')||'Not decided'));
  L.push('- Non-compete or non-solicit restrictions: '+pv('5.6'));
  L.push('');
  L.push('Other notes from the founders: '+(val('6.4')||'None'));
  L.push('');
  var f=flags();
  L.push('Flags to cover under points to review with a lawyer: '+(f.length? '' : 'None flagged from the answers.'));
  f.forEach(function(x){ L.push('- '+x); });
  return L.join('\n');
}

function headerOffset(){
  var nav=document.querySelector('nav.nav'); var off=nav?nav.getBoundingClientRect().height:72;
  return off+16;
}
function scrollToPanel(){
  var el=document.getElementById('founders-agreement-generator') || app;
  var y=el.getBoundingClientRect().top+window.scrollY-headerOffset();
  window.scrollTo({top:Math.max(0,y),behavior:'instant'});
}

// ---------- result ----------
function sv(k){ var v=val(k); return v? esc(v) : '<em>Not decided</em>'; }
function row(label, value){ return '<div class="gs-row"><dt>'+esc(label)+'</dt><dd>'+value+'</dd></div>'; }
function result(){
  var t=equityTotal();
  var h='<div class="gcard gresult">';
  h+='<h1 class="gh1">Your prompt for a starting draft</h1>';
  h+='<p class="glede">Here is your prompt. Copy it and paste it into your AI tool (for example ChatGPT, Claude, Gemini or another tool you use) to get a starting draft of a founders agreement based on your answers. Treat what it produces as a starting draft to review with a lawyer.</p>';
  // summary
  h+='<h2 class="gh3">Your answers</h2><div class="gsum">';
  h+='<section><h4>Company</h4><dl>'+row('Startup', val('1.1')?esc(val('1.1')):'<em>Not named yet</em>')+row('Stage',sv('1.2'))+row('Jurisdiction',esc(juris()))+row('Number of founders',sv('1.4'))+row('Founders',founders().map(function(i){return esc(fname(i));}).join(', '))+row('Existing agreement',sv('1.7'))+'</dl></section>';
  h+='<section><h4>Equity</h4><dl>'+row('Split',founders().map(function(i){var n=num(S['2.1.'+i]); return esc(fname(i))+' '+(n==null?'<em>Not decided</em>':fmt(n)+'%');}).join(', '))+row('Total',t.any?fmt(t.total)+'%':'<em>Not decided</em>')+row('How decided',sv('2.2'))+'</dl></section>';
  var vest=row('Vests over time',sv('2.3'));
  if(S['2.3']==='Yes') vest+=row('Period',sv('2.4'))+row('Cliff',sv('2.5'));
  vest+=row('Credit for work before incorporation',sv('2.6'))+row('Acceleration on sale',sv('2.7'));
  h+='<section><h4>Vesting</h4><dl>'+vest+'</dl></section>';
  h+='<section><h4>Roles</h4><dl>'+row('Roles',founders().map(function(i){return esc(fname(i))+': '+(val('3.1.'+i)?esc(val('3.1.'+i)):'<em>Not decided</em>');}).join('<br>'))+row('Time commitment',founders().map(function(i){return esc(fname(i))+': '+(val('3.2.'+i)?esc(val('3.2.'+i)):'<em>Not decided</em>');}).join('<br>'))+row('Outside work',sv('3.3'))+'</dl></section>';
  var adv=sv('3.6'); if((S['3.6']==='Yes'||S['3.6']==='Maybe')){ var p=num(S['3.6.pct']); adv+=', about '+(p==null?'<em>Not decided</em>':fmt(p)+'%'); }
  h+='<section><h4>Governance</h4><dl>'+row('Major decisions',sv('3.4'))+row('Deadlock',sv('3.5'))+row('Adviser or employee equity',adv)+'</dl></section>';
  var ip=row('Founder IP assignments',sv('4.1'))+row('Pre-incorporation work',sv('4.2'))+row('Employer, military or university',sv('4.3'));
  if(S['4.3']==='Yes') ip+=row('Checked for IP terms',sv('4.4'));
  ip+=row('Contractors',sv('4.5'));
  if(S['4.5']==='Yes') ip+=row('Contractor IP assignments',sv('4.6'));
  ip+=row('Earlier IP kept or licensed',sv('4.7')+(S['4.7']==='Yes'&&val('4.7.desc')?': '+esc(val('4.7.desc')):''));
  h+='<section><h4>IP</h4><dl>'+ip+'</dl></section>';
  h+='<section><h4>Departure</h4><dl>'+row('Leaver terms',sv('5.1'))+row('Good and bad leaver',sv('5.2'))+row('Who can buy',sv('5.3'))+row('Buyback price',sv('5.4'))+row('Departure before incorporation',sv('5.5'))+row('Restrictions',sv('5.6'))+'</dl></section>';
  h+='</div>';
  var f=flags();
  h+='<h2 class="gh3">Points to review with a lawyer</h2>';
  if(f.length){ h+='<ul class="gflags">'+f.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>'; }
  else h+='<p class="gnone">No flags were raised from your answers. Still review the draft with a lawyer before you rely on it.</p>';
  h+='<h2 class="gh3">Your prompt</h2>';
  h+='<pre class="gprompt" id="promptBox">'+esc(buildPrompt())+'</pre>';
  h+='<h2 class="gh3" id="nextTitle">What would you like to do next?</h2>';
  h+='<div class="gnext" role="group" aria-labelledby="nextTitle">';
  h+='<p class="gnext-note">This is a starting draft. Have a lawyer review it before you rely on it or sign it.</p>';
  h+='<div class="gnext-grid">';
  h+='<button type="button" class="gbtn gnext-btn" data-act="copy">Copy prompt</button>';
  h+='<button type="button" class="gbtn ghost gnext-btn" data-act="download">Download as text</button>';
  h+='<a class="gbtn ghost gnext-btn" id="shareBtn" data-act="share" href="'+esc(shareMailto())+'">Share with the Hammer &amp; Co. team</a>';
  h+='<!-- TEMPORARY BOOKING LINK: DLT Law booking page, to be replaced when Yitzy sends the hlawco link -->';
  h+='<a class="gbtn ghost gnext-btn" id="callBtn" href="'+esc(BOOKING_URL)+'" target="_blank" rel="noopener">Schedule a call with Yitzy</a>';
  h+='</div>';
  h+='<p class="gcopy-msg gnext-msg" id="copyMsg" role="status"></p>';
  h+='<p class="gnext-sub">Share with the Hammer &amp; Co. team copies your prompt and opens a short email draft to yitzy@hlawco.com. Paste the prompt into the email before you send it. Nothing is sent unless you send it.</p>';
  h+='<p class="gnext-links"><button type="button" class="glink" data-act="edit">Change my answers</button><span class="gsep">|</span><button type="button" class="glink" data-act="collapse">Close the generator</button></p>';
  h+='</div>';
  h+='<div class="gdisc"><p>This prompt, and any document an AI tool produces from it, is an educational starter. It is not a founders agreement and not legal advice, and using it does not create a lawyer-client relationship. AI tools can make mistakes, and laws differ between jurisdictions, so have a lawyer review any draft before you rely on it or sign it. Check your AI tool\'s own terms before pasting in confidential information.</p></div>';
  h+='</div>';
  return h;
}
function shareMailto(){
  var lines=[];
  lines.push('Hi Yitzy and the Hammer & Co. team,');
  lines.push('');
  lines.push('I created a founders agreement prompt with the Founders Agreement Generator on hlawco.com. My prompt is below.');
  lines.push('');
  if(val('6.1')) lines.push('Name: '+val('6.1'));
  if(val('6.2')) lines.push('Email: '+val('6.2'));
  if(val('6.3')) lines.push('What I would like next: '+val('6.3'));
  lines.push('');
  lines.push('[Paste your prompt here]');
  var subj='Founders agreement prompt'+(val('1.1')?' for '+val('1.1'):'');
  return 'mailto:yitzy@hlawco.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(lines.join('\n'));
}
function copyPrompt(btn){
  var txt=buildPrompt(); var msg=document.getElementById('copyMsg');
  function done(ok){ msg.textContent = ok?'Copied':'Select the prompt and copy it'; setTimeout(function(){msg.textContent='';},2500); }
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){done(true);},function(){fallback();}); }
  else fallback();
  function fallback(){ var ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); var ok=false; try{ok=document.execCommand('copy');}catch(e){} document.body.removeChild(ta); done(ok); }
}
function downloadPrompt(){
  var blob=new Blob([buildPrompt()],{type:'text/plain;charset=utf-8'});
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  var n=val('1.1').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase();
  a.download=(n?n+'-':'')+'founders-agreement-prompt.txt';
  document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href); a.remove();},500);
}

window.__genDemo = { state:S, prompt:buildPrompt, flags:flags, goto:function(n){step=n; render();} };
render(false);
})();
