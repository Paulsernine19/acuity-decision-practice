/* Local Chrome smoke checks. No npm dependencies, no external requests.
   Run: node scripts/verify-activity.cjs
   CHROME_PATH may point to Chrome or Edge on another machine. */
const fs = require('fs');
const path = require('path');
const {spawn} = require('child_process');
const {pathToFileURL} = require('url');
const assert = require('assert/strict');
const crypto = require('crypto');
const root = path.resolve(__dirname, '..');
const sourceHash=()=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'index.html'))).digest('hex');
const testedSourceHash=sourceHash();
const out = path.join(root, 'output', 'local-review');
fs.mkdirSync(out, {recursive:true});
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = spawn(chrome, ['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check',
  '--remote-debugging-pipe', '--disable-background-networking',
  '--user-data-dir='+path.join(out,'chrome-profile-'+process.pid)], {stdio:['ignore','ignore','pipe','pipe','pipe'],windowsHide:true});
let seq=0, buffer='', session, errors=[], pending=new Map(), checks=[];
browser.on('error',e=>{console.error(e);process.exitCode=1});
browser.stdio[4].on('data',chunk=>{
  buffer+=chunk.toString(); let end;
  while((end=buffer.indexOf('\0'))>=0){
    const line=buffer.slice(0,end);buffer=buffer.slice(end+1);if(!line)continue;
    const msg=JSON.parse(line);
    if(msg.id&&pending.has(msg.id)){const p=pending.get(msg.id);pending.delete(msg.id);clearTimeout(p.timer);msg.error?p.reject(new Error(JSON.stringify(msg.error))):p.resolve(msg.result)}
    if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.text+': '+(msg.params.exceptionDetails.exception?.description||''));
  }
});
function send(method,params={},sid=session){return new Promise((resolve,reject)=>{
  const id=++seq,timer=setTimeout(()=>{pending.delete(id);reject(new Error('CDP timeout: '+method))},method==='Page.captureScreenshot'?30000:15000);
  pending.set(id,{resolve,reject,timer});browser.stdio[3].write(JSON.stringify({id,method,params,...(sid?{sessionId:sid}:{})})+'\0');
})}
async function js(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function key(key,code){await send('Input.dispatchKeyEvent',{type:'keyDown',key,code});await send('Input.dispatchKeyEvent',{type:'keyUp',key,code});await delay(120)}
async function shot(name){await send('Page.bringToFront');await delay(100);const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(r.data,'base64'))}
async function click(selector){await js(`(()=>{const b=document.querySelector(${JSON.stringify(selector)});if(!b)throw Error('Missing button: '+${JSON.stringify(selector)});if(!b.getClientRects().length||b.closest('[inert]'))throw Error('Button unavailable: '+${JSON.stringify(selector)});b.scrollIntoView({block:'center'});b.click()})()`);await delay(160)}
function check(name,value){assert(value,name);checks.push(name);console.log('PASS '+name)}
async function waitFor(expression){for(let i=0;i<50;i++){if(await js(expression))return;await delay(100)}throw Error('Timed out: '+expression)}
(async()=>{
  try{
    await send('Browser.getVersion',{},null);
    const {targetId}=await send('Target.createTarget',{url:'about:blank'},null);
    session=(await send('Target.attachToTarget',{targetId,flatten:true},null)).sessionId;
    await send('Page.enable');await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride',{width:402,height:404,deviceScaleFactor:1,mobile:false});
    await send('Page.navigate',{url:pathToFileURL(path.join(root,'index.html')).href+'?embed=1&lms=0'});
    await waitFor(`!!document.querySelector('.splash,.dash-lite')`);
    await js(`localStorage.clear();prefs.still=true;home()`);await delay(200);
    check('Clinical theme uses a neutral background',await js(`getComputedStyle(document.documentElement).backgroundColor==='rgb(244, 246, 248)'`));
    check('Decorative colour field is removed',await js(`getComputedStyle(document.body,'::before').display==='none'`));
    check('Opening primary button follows reference pill shape',await js(`getComputedStyle(document.querySelector('.sp-actions button')).borderRadius==='999px'`));
    check('Opening screen renders at 402x404',await js(`!!document.querySelector('.sp-actions button')`));
    check('A first-time learner is walked through before meeting a patient',await js(`document.querySelector('.sp-actions button').getAttribute('onclick').includes('onboard(0,1)')`));
    check('The first-time cover offers no way round the walkthrough',await js(`document.querySelectorAll('.sp-actions button').length===1`));
    check('The cover no longer advertises a guided stage',await js(`!/Guided practice/.test(document.querySelector('.splash').textContent)`));
    check('The walkthrough covers the pathway the guided patient used to teach',await js(`SLIDES.length>=5&&SLIDES.some(x=>/pathway/i.test(x.t))&&!SLIDES.some(x=>/guided patient/i.test(x.d))`));
    check('The walkthrough does not pre-answer which set of vital signs decides acuity',await js(`!SLIDES.some(x=>/second set|set 2/i.test(x.t+' '+x.d+' '+(x.art||'')))`));
    check('The post-treatment rule can still be looked up in the quick reference',await js(`/post-treatment set/i.test(refHTML())`));
    check('The GREEN disposition caveat still reaches the learner at feedback',await js(`/not confirmation that the patient is safe for non-conveyance/.test(dispExplain({c:C.find(x=>x.id==='g-head'),disp:'refer',lvl:0}))`));
    check('Opening photo fills the slide with a visible overlay',await js(`(()=>{const p=document.querySelector('.sp-photo'),s=document.querySelector('.splash');return getComputedStyle(p).position==='absolute'&&getComputedStyle(p,'::after').display!=='none'&&Math.abs(p.getBoundingClientRect().height-s.getBoundingClientRect().height)<2})()`));
    await shot('phone-opening');
    await click('.sp-actions button');
    const nSlides=await js(`SLIDES.length`);
    for(let i=0;i<nSlides;i++){
      check('Onboarding step '+(i+1)+' reachable',await js(`ob===${i}&&!!document.querySelector('.onb .cta')`));
      check('Onboarding artwork '+(i+1)+' does not overlap heading',await js(`(()=>{const art=document.querySelector('.onb-art'),child=art.querySelector(':scope > :not(.a-glow)'),heading=document.querySelector('.onb h1');return child.getBoundingClientRect().bottom<=heading.getBoundingClientRect().top+1})()`));
      await js(`document.querySelector('.onb .cta').scrollIntoView({block:'center'})`);
      check('Onboarding Continue '+(i+1)+' can scroll into frame',await js(`(()=>{const r=document.querySelector('.onb .cta').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1})()`));
      if(i===1)await shot('phone-onboarding-step-2');
      check('Onboarding step '+(i+1)+' can be left at any point',await js(`[...document.querySelectorAll('.onb-top button')].some(b=>/Skip/.test(b.textContent))`));
      await click('.onb .cta');
    }
    await waitFor(`!!document.querySelector('#dsp-go')`);await click('#dsp-go');
    check('Practice opens straight after onboarding',await js(`state.phase==='practice'&&!!state.current&&!document.getElementById('app').inert`));
    // The first practice patient is randomised. Use the reviewed head-injury case for
    // deterministic clinical presentation and guided-answer checks below.
    await js(`state.queue=['g-head'];state.idx=0;state.setsOk=false;render()`);await delay(200);
    check('Subsequent calls are inline without mandatory overlay',await js(`!document.querySelector('#dsp-go')&&!!document.querySelector('.call-brief')`));
    check('The patient screen carries no standing GREEN disposition banner',await js(`!document.querySelector('.encounter .matrix-note')`));
    check('Head-injury case shows treatment section',await js(`state.current.id==='g-head'&&!!document.querySelector('.management')`));
    check('Patient identity uses the neutral silhouette',await js(`!!document.querySelector('.portrait [aria-label="Simulated patient"]')`));
    check('Record entries use flat row styling',await js(`getComputedStyle(document.querySelector('.record.epcr li')).boxShadow==='none'&&getComputedStyle(document.querySelector('.record.epcr li')).borderRadius==='0px'`));
    check('Phone tools fit inside header',await js(`(()=>{const b=document.querySelector('.aa-btn').getBoundingClientRect(),t=document.querySelector('.tools-label').getBoundingClientRect();return b.right<=innerWidth&&t.right<=b.right&&t.left>=b.left})()`));
    await shot('phone-patient');
    await js(`window.scrollTo(0,400)`);await delay(100);
    check('Phone view switcher stays reachable during scroll',await js(`(()=>{const r=document.querySelector('.case-navigation-bar').getBoundingClientRect();return r.top>=-1&&r.top<=1&&r.bottom<=innerHeight})()`));
    check('Phone view switcher has an opaque reading surface',await js(`getComputedStyle(document.querySelector('.case-navigation-bar')).backgroundColor==='rgb(244, 246, 248)'`));
    check('Every section is on one page on a phone',await js(`['patient','vitals','decision'].every(n=>getComputedStyle(document.querySelector('[data-case-panel="'+n+'"]')).display!=='none')`));
    check('Patient and vitals each carry a fold control',await js(`['panel-patient','panel-vitals'].every(id=>{const h=document.querySelector('#'+id+'>.fold-h');return h&&h.tagName==='BUTTON'&&h.getAttribute('aria-expanded')==='true'})`));
    check('The decision section cannot be folded away',await js(`(()=>{const h=document.querySelector('#decide>.fold-h');return !!h&&h.tagName!=='BUTTON'&&!h.hasAttribute('aria-expanded')})()`));
    await js(`window.scrollTo(0,0)`);await delay(60);
    await click('#panel-patient>.fold-h');
    check('Folding a section hides its body and keeps its header',await js(`(()=>{const p=document.getElementById('panel-patient'),h=p.querySelector(':scope>.fold-h');return getComputedStyle(p.querySelector(':scope>.fold-b')).display==='none'&&h.getAttribute('aria-expanded')==='false'&&h.getClientRects().length>0})()`));
    check('A folded section leaves the next one reachable',await js(`document.getElementById('panel-vitals').getBoundingClientRect().top<innerHeight`));
    await click('.case-views [data-case-view="patient"]');
    check('Jumping to a folded section unfolds it',await js(`document.querySelector('#panel-patient>.fold-h').getAttribute('aria-expanded')==='true'`));
    await click('.case-views [data-case-view="vitals"]');
    check('A section chip scrolls to its section',await js(`(()=>{const r=document.getElementById('panel-vitals').getBoundingClientRect(),b=document.querySelector('.case-navigation-bar').getBoundingClientRect();return Math.abs(r.top-b.height)<26})()`));
    check('BP has systolic and diastolic in both sets',await js(`document.querySelectorAll('.mon-bp small').length===2`));
    await js(`document.querySelector('.lp-device').scrollIntoView({block:'start'})`);await shot('phone-monitor');
    await click('#mont2');
    await click('.case-views [data-case-view="decision"]');
    check('Mobile decisions are in document flow',await js(`getComputedStyle(document.getElementById('decide')).position!=='fixed'&&getComputedStyle(document.getElementById('sheetbody')).display!=='none'`));
    check('The decision reaches the top of the screen when its chip is used',await js(`(()=>{const r=document.getElementById('decide').getBoundingClientRect(),b=document.querySelector('.case-navigation-bar').getBoundingClientRect();return Math.abs(r.top-b.height)<26})()`));
    check('The chip highlight follows the section being read',await js(`(document.querySelector('.case-views [aria-current="true"]')||{}).dataset.caseView==='decision'`));
    check('Scrolling back up moves the highlight with the reader',await js(`(()=>{window.scrollTo(0,0);syncSection();return (document.querySelector('.case-views [aria-current="true"]')||{}).dataset.caseView==='patient'})()`));
    await click('.case-views [data-case-view="decision"]');
    check('The first practice patient goes straight to the questions',await js(`!document.querySelector('#g0')&&!!document.getElementById('qs')&&!document.getElementById('qs').classList.contains('hidden')`));
    await click('#decision-continue');
    check('Missing selection stays on current question with guidance',await js(`qi===0&&!document.getElementById('need').classList.contains('hidden')`));
    await click('[data-level="0"]');
    check('Selecting acuity does not advance automatically',await js(`qi===0&&ans===0`));
    await js(`document.getElementById('q1').focus()`);await key('g','KeyG');
    check('Keyboard selection does not advance automatically',await js(`qi===0&&ans===0`));
    await shot('phone-decision');
    await click('.case-views [data-case-view="patient"]');
    await click('.case-views [data-case-view="vitals"]');
    check('Observation set survives clinical-view switching',await js(`document.getElementById('mont2').getAttribute('aria-selected')==='true'`));
    await click('.case-views [data-case-view="decision"]');
    check('Answer survives clinical-view switching',await js(`ans===0&&document.querySelector('[data-level="0"]').getAttribute('aria-pressed')==='true'`));
    await click('.aa-btn');await click('.aa-pop button[onclick*="showHelp"]');
    check('Help opens without losing answers',await js(`!!document.querySelector('.navigation-help')&&ans===0`));
    await click('.navigation-help .ref-x');
    await js(`document.getElementById('q1').focus()`);await key('Enter','Enter');
    check('Enter explicitly continues the selected answer',await js(`qi===1`));
    await js(`document.querySelector('[data-reason="'+state.current.opts.findIndex(o=>o.ok)+'"]').click()`);await delay(400);
    check('Selecting finding does not advance automatically',await js(`qi===1`));
    await click('#decision-continue');
    await click('[data-disp="tr"]');
    await click('#decision-continue');
    await click('.rv-c');
    check('Review Change returns to editable acuity',await js(`qi===0&&ans===0&&dsel==='tr'`));
    await click('#decision-continue');await click('#decision-continue');await click('#decision-continue');
    await click('[data-conf="c"]');
    check('Confidence selection does not submit',await js(`conf==='c'&&!submitted&&state.results.length===0`));
    await js(`document.getElementById('q4').focus()`);await key('1','Digit1');
    check('Keyboard confidence does not submit',await js(`conf==='g'&&!submitted&&state.results.length===0`));
    await click('[data-conf="c"]');
    await click('.case-views [data-case-view="vitals"]');await click('.case-views [data-case-view="decision"]');
    check('Confidence and review survive view switching',await js(`qi===3&&conf==='c'&&document.querySelector('[data-conf="c"]').getAttribute('aria-pressed')==='true'&&!submitted`));
    await click('.ab-qr');await click('.ref-x');
    check('Quick reference preserves decision state',await js(`ans===0&&dsel==='tr'&&conf==='c'&&!document.getElementById('app').inert`));
    await js(`document.querySelector('[data-conf="c"]').scrollIntoView({block:'center'})`);
    await shot('phone-review');
    // The fold header used to be sticky, so while scrolling it sat on top of the
    // section it heads: it covered the first 54px of the body and swallowed taps
    // meant for the monitor's SET 1 / SET 2 tabs, collapsing the whole section.
    check('Scrolling never parks a fold header on top of the monitor set tabs',await js("(()=>{showCaseView('vitals');const tabs=[...document.querySelectorAll('.mon-tab')];if(!tabs.length)return false;for(const y of [0,400,900,1400,1900]){window.scrollTo(0,y);for(const t of tabs){const b=t.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)continue;const el=document.elementFromPoint(Math.round(b.left+b.width/2),Math.round(b.top+3));if(el&&el.closest('.fold-h'))return false}}return true})()"));
    check('A folded section still says who the patient is and what is inside',await js("(()=>{foldSet('panel-patient',false);foldSet('panel-vitals',false);const a=document.querySelector('#panel-patient>.fold-h').textContent,b=document.querySelector('#panel-vitals>.fold-h').textContent;foldSet('panel-patient',true);foldSet('panel-vitals',true);return /year-old/.test(a)&&/Two sets/.test(b)})()"));
    check('The scroll room under the decision is not drawn as an empty box',await js("(()=>{const d=document.querySelector('.enc-decide');const cs=getComputedStyle(d);return parseFloat(cs.minHeight)>200&&parseFloat(cs.borderTopWidth)===0&&cs.boxShadow==='none'})()"));
    check('The section jump buttons have a visible edge',await js("[...document.querySelectorAll('.case-navigation .view-actions .ghost')].every(b=>parseFloat(getComputedStyle(b).borderTopWidth)>=1)"));
    check('Folding does not move the header the learner is reading',await js(`(()=>{const h=document.querySelector('#panel-patient>.fold-h');showCaseView('patient');window.scrollTo(0,window.scrollY);const before=h.getBoundingClientRect().top;h.click();const after=h.getBoundingClientRect().top;h.click();return Math.abs(after-before)<3})()`));
    await click('.case-views [data-case-view="decision"]');
    await click('#submit');
    check('The first practice answer submits correctly',await js(`state.results.length===1&&state.results[0].ok`));
    check('Next navigation available after feedback',await js(`!document.getElementById('submit').hidden&&!document.getElementById('submit').disabled`));
    check('Feedback has one visible primary action',await js(`[...document.querySelectorAll('button.primary')].filter(b=>b.getClientRects().length&&!b.hidden).length===1`));
    await shot('phone-feedback');
    await click('#submit');
    check('Practice carries straight on to the next patient',await js(`state.phase==='practice'&&!document.querySelector('.res')&&!!document.getElementById('decide')&&state.idx===1`));
    for(const correct of [true,false]){
      await js(`start('final')`);await delay(200);
      for(let i=0;i<10;i++){
        check('No repeated arrival overlay '+(correct?'pass':'fail')+' patient '+(i+1),await js(`!document.querySelector('#dsp-go')`));
        await click('.case-views [data-case-view="decision"]');
        const level=await js(correct?'state.current.lvl':'state.current.lvl===2?0:2');
        await click(`[data-level="${level}"]`);
        await click('#decision-continue');
        const reason=await js(`state.current.opts.findIndex(o=>${correct?'o.ok':'!o.ok'})`);
        await click(`[data-reason="${reason}"]`);
        await click('#decision-continue');
        if(level===0){await click(`[data-disp="${await js(correct?'state.current.disp':"'tr'")}"]`);await click('#decision-continue')}
        else check('Transport automatically assigned and explained '+i+' '+correct,await js(`dsel==='transport'&&!!document.querySelector('.rv-auto')`));
        await click('[data-conf="c"]');
        await click('#submit');
        check('Final check defers detailed feedback '+i+' '+correct,await js(`!document.querySelector('#feedback .fb-more')&&document.getElementById('feedback').textContent.includes('Feedback follows')`));
        await click('#submit');
      }
      check(correct?'Full 10-patient check passes with correct answers':'Failed check offers targeted practice',await js(correct?`state.done&&state.results.length===10&&state.results.every(r=>r.ok)&&state.best.final.pass`:`state.done&&state.need&&state.focus.length>0&&!!document.querySelector('.res-acts button')`));
      await js(`window.scrollTo(0,0)`);await shot(correct?'phone-results-pass':'phone-results-practice');
      if(!correct){
        await click('.res-acts button');
        check('Targeted practice opens after failed final',await js(`state.phase==='practice'&&!!state.current`));
      }
    }
    // A new journey reintroduces the arrival call; a new phase within one journey does not.
    await js(`state.best={};start('practice')`);await delay(200);
    check('Arrival introduction returns for a new journey',await js(`state.callIntroduced===true&&!!document.querySelector('#dsp-go')`));
    await click('#dsp-go');
    check('Arrival introduction is dismissed and not repeated',await js(`!document.querySelector('#dsp-go')`));
    // All bank cases: repeated generation must preserve acuity and use only scoring vitals.
    const regression=await js(`(()=>{const failures=[];for(const c of C)for(let i=0;i<20;i++){const m=make(c);if(m.lvl!==LVL[c.id])failures.push(c.id+': level');for(const v of [m.v,m.v1]){if(Object.keys(v).length!==6)failures.push(c.id+': scoring keys');const d=trainingDBP(v.sbp);if(!(d>0&&d<v.sbp))failures.push(c.id+': DBP')}}return {cases:C.length,failures}})()`);
    check('All '+regression.cases+' cases preserve acuity over 20 generations',regression.failures.length===0);
    // Every edge of the approved vitals criteria, on both sides. 0 GREEN, 1 YELLOW, 2 RED.
    const bands = {
      rr:   [[8,2],[9,1],[11,1],[12,0],[22,0],[23,1],[34,1],[35,2]],
      spo2: [[85,2],[86,1],[94,1],[95,0],[100,0]],
      hr:   [[35,2],[36,1],[54,1],[55,0],[110,0],[111,1],[159,1],[160,2]],
      sbp:  [[80,2],[81,1],[104,1],[105,0],[170,0],[171,1]],
      temp: [[32,2],[32.1,1],[35.9,1],[36,0],[38.5,0],[38.6,1]],
      rbs:  [[3.9,1],[4,0],[14.9,0],[15,1]]
    };
    const bandMismatch = await js(`(()=>{const want=${JSON.stringify(bands)},bad=[];for(const k of Object.keys(want))for(const [v,l] of want[k])if(phys(k,v)!==l)bad.push(k+'='+v+' expected '+l+' got '+phys(k,v));return bad})()`);
    check('Physiology bands match the approved criteria'+(bandMismatch.length?': '+bandMismatch.join('; '):''),bandMismatch.length===0);
    check('RBS alone never reaches RED',await js(`[0.1,2,3.9,4,14.9,15,30,60].every(v=>phys('rbs',v)<2)`));
    check('Supplementary vital chart renderers remain available',await js(`[['hr',78],['rr',18],['spo2',97],['sbp',121],['temp',36.8]].every(([k,v])=>vitalChart(k,v).includes('<svg'))`));
    await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
    await js(`(()=>{const prior=state;state={...state,queue:[],results:[],done:false};localStorage.removeItem(SEEN);splashHome();state=prior;window.scrollTo(0,0)})()`);await shot('desktop-opening');
    await js(`dashboard();window.scrollTo(0,0)`);
    check('Dashboard photograph fills the screen',await js(`(()=>{const s=document.querySelector('.dash-lite').getBoundingClientRect(),p=document.querySelector('.dash-art').getBoundingClientRect();return s.width===innerWidth&&s.height>=innerHeight&&Math.abs(p.width-s.width)<2&&Math.abs(p.height-s.height)<2})()`));
    check('Dashboard primary action matches the intro',await js(`getComputedStyle(document.querySelector('.dash-hero button.primary')).borderRadius==='999px'`));
    check('Dashboard progress title stays readable',await js(`getComputedStyle(document.querySelector('.dh-txt b')).color==='rgb(255, 255, 255)'`));
    check('Dashboard display control matches rounded tools',await js(`getComputedStyle(document.querySelector('.aa-btn')).borderRadius==='999px'`));
    await shot('desktop-dashboard');
    await send('Emulation.setDeviceMetricsOverride',{width:402,height:404,deviceScaleFactor:1,mobile:false});
    await shot('phone-dashboard');
    check('Phone dashboard has no horizontal overflow',await js(`document.documentElement.scrollWidth<=innerWidth`));
    await js(`document.querySelector('.dash-hero button.primary').scrollIntoView({block:'center'})`);
    check('Phone dashboard primary action is reachable',await js(`(()=>{const r=document.querySelector('.dash-hero button.primary').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight})()`));
    await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
    await js(`state.phase='practice';state.queue=['g-head'];state.idx=0;state.results=[];state.done=false;state.setsOk=false;render()`);await delay(200);
    check('Desktop decisions span the two content columns',await js(`getComputedStyle(document.querySelector('.encounter')).gridTemplateAreas.includes('"dec dec"')`));
    await shot('desktop-patient');
    await js(`document.getElementById('decide').scrollIntoView({block:'start'})`);await shot('desktop-decisions');
    await js(`state.phase='final';state.setsOk=true;render();selectLevel(0);continueDecision();selectReason(state.current.opts.findIndex(o=>o.ok));continueDecision();selectDisp('tr');continueDecision();document.getElementById('decide').scrollIntoView({block:'start'})`);
    await shot('desktop-review');
    await js(`toggleAa(true)`);await key('Escape','Escape');
    check('Escape closes Display and help menu',await js(`document.getElementById('aa-pop').hidden`));
    for(const [width,height,big] of [[320,568,false],[736,414,false],[402,404,true]]){
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
      await js(`prefs.big=${big};applyPrefs();showCaseView('decision',false);document.getElementById('submit').scrollIntoView({block:'center'})`);await delay(100);
      check('Submit reachable at '+width+'x'+height+(big?' larger text':''),await js(`(()=>{const r=document.getElementById('submit').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight})()`));
      check('No horizontal page overflow at '+width+'x'+height+(big?' larger text':''),await js(`document.documentElement.scrollWidth<=innerWidth+1`));
    }
    // Practice comes before the final check; the final opens when every skill is ready.
    await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
    await js(`(()=>{state.phase='practice';state.idx=0;state.done=true;state.results=[];state.queue=[];state.best={practice:{ok:1,n:1,pass:null}};state.mast={};state.need=null;state.focus=[];state.seen=[];SCORM.save();localStorage.setItem(SEEN,'1')})()`);
    await send('Page.navigate',{url:pathToFileURL(path.join(root,'index.html')).href+'?lms=0'});
    await waitFor(`!!document.querySelector('.dash-lite')`);
    check('Final check is locked until practice is done',await js(`!finalUnlocked()`));
    check('Home offers practice as the step after the guided patient',await js(`document.querySelector('.dh-txt b').textContent.trim()==='Practice'`));
    check('Home shows how many skills are ready',await js(`/0 of 7 skills ready/.test(document.querySelector('.dash-hero').textContent)`));
    check('Home primary action starts practice',await js(`document.querySelector('.dash-hero button.primary').getAttribute('onclick').includes("start('practice')")`));
    await shot('desktop-home-practice');
    await js(`prefs.still=true;start('practice')`);await delay(250);
    check('Practice run is open-ended, not a fixed block',await js(`state.phase==='practice'&&!isTargeted()&&state.queue.length===1`));
    check('Practice screen is not labelled targeted practice',await js(`document.querySelector('.ab-mid b').textContent.trim()==='Practice'`));
    check('A new journey still introduces the arrival call',await js(`!!document.querySelector('#dsp-go')`));
    await click('#dsp-go');
    {
      const lv=await js(`state.current.lvl`);
      await click(`[data-level="${lv}"]`);await click('#decision-continue');
      await click(`[data-reason="${await js(`state.current.opts.findIndex(o=>o.ok)`)}"]`);await click('#decision-continue');
      if(lv===0){await click(`[data-disp="${await js(`state.current.disp`)}"]`);await click('#decision-continue')}
      await click('[data-conf="c"]');await click('#submit');
    }
    check('Practice queues another patient after feedback',await js(`state.queue.length>state.results.length`));
    check('Practice offers a way to stop',await js(`!!document.getElementById('endprac')`));
    check('Skills-ready counter updates after a practice answer',await js(`document.querySelector('.ab-count').textContent.includes(nMastered()+'/')&&nMastered()>0`));
    await js(`window.scrollTo(0,document.documentElement.scrollHeight)`);await delay(220);
    check('The pinned vitals column does not cover the decision panel',await js(`(()=>{const v=document.querySelector('.enc-vitals'),d=document.getElementById('decide');if(!v||!d)return false;const a=v.getBoundingClientRect(),b=d.getBoundingClientRect();const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x<=2||y<=2)return true;const px=Math.round(Math.max(a.left,b.left)+x/2),py=Math.round(Math.max(a.top,b.top)+y/2);const hit=document.elementFromPoint(px,py);return !!hit&&(d===hit||d.contains(hit))})()`));
    await js(`document.getElementById('decide').scrollIntoView({block:'start'})`);await shot('desktop-practice-feedback');
    await click('#endprac');
    check('End practice goes straight to the results',await js(`state.done&&!!document.querySelector('.res')`));
    {
      // The guided pathway is no longer a stage of its own. It returns inside
      // practice when a learner gets two patients wrong in a row.
      const wrong=`(()=>{const m=state.current;selectLevel(m.lvl===2?0:2);selectReason(m.opts.findIndex(o=>!o.ok));selectDisp(m.disp==='tr'?'transport':'tr');const c=document.querySelector('[data-conf="g"]');if(c)c.click();submit();return state.results[state.results.length-1].ok===false})()`;
      await js(`start('practice')`);await delay(300);
      await js(`const g=document.getElementById('dsp-go');if(g)g.click()`);await delay(300);
      // Step g0 only exists until the learner has answered "which set" once,
      // so the guide is detected by its container, not by its first step.
      check('A fresh practice patient is not guided',await js(`!document.querySelector('#guide')`));
      check('First wrong answer recorded',await js(wrong));
      check('One wrong answer does not reopen the guided pathway',await js(`(()=>{next();return !document.querySelector('#guide')})()`));
      check('Second wrong answer recorded',await js(wrong));
      check('Two wrong in a row brings the guided pathway back',await js(`(()=>{next();return !!document.querySelector('#guide')&&document.getElementById('qs').classList.contains('hidden')})()`));
      await js(`(()=>{for(let i=0;i<12&&document.getElementById('qs').classList.contains('hidden');i++){const step=[...document.querySelectorAll('#guide .gstep')].find(x=>!x.classList.contains('hidden')&&[...x.querySelectorAll('button')].some(b=>!b.disabled));if(!step)break;const b=[...step.querySelectorAll('button')].find(x=>!x.disabled);if(!b)break;b.click()}})()`);await delay(950);
      check('The guided pathway hands over to the questions',await js(`!document.getElementById('qs').classList.contains('hidden')`));
      await js(`SKILLS.forEach(([k])=>{state.mast[k]={s:9,n:1,m:true}});state.done=true;state.results=[];state.queue=[];SCORM.save()`);
    }
    await js(`(()=>{SKILLS.forEach(([k])=>{state.mast[k]={s:9,n:1,m:true}});state.phase='practice';state.queue=[];state.results=[];state.done=false;SCORM.save()})()`);
    await send('Page.navigate',{url:pathToFileURL(path.join(root,'index.html')).href+'?lms=0'});
    await waitFor(`!!document.querySelector('.dash-lite')`);
    check('Final check opens once every skill is ready',await js(`finalUnlocked()`));
    check('One skill short still keeps the final check locked',await js(`(()=>{const q=state.queue,m=state.mast,b=state.best;state.queue=['g-head'];state.mast={};SKILLS.forEach(([k])=>{state.mast[k]={s:9,n:1,m:true}});state.mast[SKILLS[0][0]]={s:0,n:1,m:false};state.best={final:{ok:9,n:10,pass:false}};const locked=!finalUnlocked();state.queue=q;state.mast=m;state.best=b;return locked})()`));
    check('A previous final attempt does not unlock it on its own',await js(`(()=>{const q=state.queue,m=state.mast,b=state.best;state.queue=['g-head'];state.mast={};state.best={final:{ok:10,n:10,pass:true}};const locked=!finalUnlocked();state.queue=q;state.mast=m;state.best=b;return locked})()`));
    check('Every skill ready unlocks it',await js(`(()=>{const q=state.queue,m=state.mast,b=state.best;state.queue=['g-head'];state.mast={};SKILLS.forEach(([k])=>{state.mast[k]={s:9,n:1,m:true}});state.best={};const open=finalUnlocked();state.queue=q;state.mast=m;state.best=b;return open})()`));
    check('A truncated LMS record falls back to the local copy',await js(`(()=>{const good=localStorage.getItem(KEY);if(!good)return false;const cut=good.slice(0,Math.floor(good.length*0.6));const real=SCORM.api;SCORM.api={LMSGetValue:k=>k==='cmi.suspend_data'?cut:'',LMSSetValue:()=>'true',LMSCommit:()=>'true'};const s=SCORM.load();SCORM.api=real;return !!s&&Array.isArray(s.queue)})()`));
    check('Saved progress no longer carries the unused weak field',await js(`(()=>{SCORM.save();const o=JSON.parse(localStorage.getItem(KEY)||'{}');return !('weak' in o)})()`));
    check('Suspend data stays inside the SCORM 1.2 limit under load',await js(`(()=>{const keep=JSON.parse(localStorage.getItem(KEY)||'{}');let out='';const real=SCORM.api;
      SCORM.api={LMSGetValue:()=>'',LMSSetValue:(k,v)=>{if(k==='cmi.suspend_data')out=v;return 'true'},LMSCommit:()=>'true'};
      state.mast=state.mast||{};SKILLS.forEach(([k])=>{state.mast[k]=state.mast[k]||{s:1,n:1,m:true}});
      state.seen=Array.from({length:C.length},(_,i)=>i);
      state.hist=Array.from({length:12},(_,i)=>['f',i%11,10,i%2]);
      state.results=Array.from({length:12},(_,i)=>({id:C[i].id,lvl:1,ans:1,disp:'transport',dAns:'transport',rOk:true,ok:true,under:false,unsafe:false,imm:true,conf:'c'}));
      state.queue=C.slice(0,12).map(c=>c.id);
      SCORM.save();SCORM.api=real;
      const p=JSON.parse(out),ok=out.length<=4096&&p.results.length===12&&p.queue.length===12&&!!p.mast&&(p.seen||[]).length===C.length;
      Object.assign(state,keep);SCORM.save();return ok})()`));
    check('An oversized record sheds history and seen patients, never answers',await js(`(()=>{const keep=JSON.parse(localStorage.getItem(KEY)||'{}');let out='';const real=SCORM.api;
      SCORM.api={LMSGetValue:()=>'',LMSSetValue:(k,v)=>{if(k==='cmi.suspend_data')out=v;return 'true'},LMSCommit:()=>'true'};
      state.mast=state.mast||{};
      state.seen=Array.from({length:C.length},(_,i)=>i);
      state.hist=Array.from({length:60},(_,i)=>['f',i%11,10,i%2]);
      state.results=Array.from({length:90},(_,i)=>({id:C[i%C.length].id,lvl:1,ans:1,disp:'transport',dAns:'transport',rOk:true,ok:true,under:false,unsafe:false,imm:true,conf:'c'}));
      state.queue=C.slice(0,90).map(c=>c.id);
      SCORM.save();SCORM.api=real;
      const p=JSON.parse(out),ok=out.length<=4096&&p.results.length===90&&p.queue.length===90&&(p.hist||[]).length===0&&(p.seen||[]).length===0;
      Object.assign(state,keep);SCORM.save();return ok})()`));
    check('A record that is gone everywhere reads as a fresh start',await js(`(()=>{const good=localStorage.getItem(KEY);const real=SCORM.api;localStorage.removeItem(KEY);SCORM.api={LMSGetValue:()=>'{broken',LMSSetValue:()=>'true',LMSCommit:()=>'true'};const s=SCORM.load();SCORM.api=real;localStorage.setItem(KEY,good);return s===null})()`));
    check('Home invites the final challenge',await js(`document.querySelector('.dh-txt b').textContent.includes('Final challenge')`));
    check('Home still offers more practice when ready',await js(`[...document.querySelectorAll('.dash-links .lnk')].some(b=>/Keep practising/.test(b.textContent))`));
    await shot('desktop-home-ready');
    await send('Emulation.setDeviceMetricsOverride',{width:402,height:404,deviceScaleFactor:1,mobile:false});
    await send('Page.navigate',{url:pathToFileURL(path.join(root,'index.html')).href+'?lms=0'});
    await waitFor(`!!document.querySelector('.splash,.dash-lite')`);
    await js(`prefs.still=true;onboard(1,1);document.querySelector('.onb .cta').scrollIntoView({block:'center'})`);
    check('Standalone phone step 2 Continue is reachable',await js(`(()=>{const r=document.querySelector('.onb .cta').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1})()`));
    await shot('phone-standalone-step-2');
    // Reset is in Display & help on every screen, for everyone. Because it is
    // destructive and one tap away, the first select only arms it: it must take a
    // second select to erase, and it must keep display preferences and land on the
    // cover rather than the dashboard.
    await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
    await send('Page.navigate',{url:pathToFileURL(path.join(root,'index.html')).href+'?lms=0'});
    await waitFor(`!!document.querySelector('.splash,.dash-lite')`);
    await js(`localStorage.setItem('patientSideSeenIntro','1');localStorage.setItem('patientSidePrefs',JSON.stringify({big:true}));state.phase='practice';state.queue=['g-head'];state.idx=0;state.results=[];state.done=false;state.callIntroduced=true;render();SCORM.save()`);
    await delay(300);
    check('Reset is offered on a plain URL, with no author flag',await js(`!!document.querySelector('.aa-pop .aa-reset')`));
    check('Reset starts in its resting state',await js(`(()=>{const b=document.querySelector('.aa-reset');return !b.classList.contains('armed')&&/Reset and start over/.test(b.textContent)})()`));
    check('Progress is stored before the reset',await js(`!!localStorage.getItem('patientSideV32')`));
    await js(`document.querySelector('.aa-reset').click()`);await delay(200);
    check('First select arms instead of erasing',await js(`(()=>{const b=document.querySelector('.aa-reset');return !!b&&b.classList.contains('armed')&&/Select again/.test(b.textContent)&&!!localStorage.getItem('patientSideV32')})()`));
    await js(`toggleAa(false)`);await delay(150);
    check('Closing the menu cancels the pending erase',await js(`(()=>{const b=document.querySelector('.aa-reset');return !!b&&!b.classList.contains('armed')&&!!localStorage.getItem('patientSideV32')})()`));
    await js(`toggleAa(true);document.querySelector('.aa-reset').click()`);await delay(200);
    await js(`document.querySelector('.aa-reset').click()`);
    await waitFor(`!!document.querySelector('.splash')`);
    check('Reset clears saved progress',await js(`!localStorage.getItem('patientSideV32')`));
    check('Reset forgets that the cover was seen',await js(`!localStorage.getItem('patientSideSeenIntro')`));
    check('Reset keeps display preferences',await js(`!!localStorage.getItem('patientSidePrefs')`));
    check('Reset lands on the cover, not the dashboard',await js(`!!document.querySelector('.splash')&&!document.querySelector('.dash-lite')`));
    check('Cover after reset offers the first-time walkthrough',await js(`/show me how it works/i.test(document.body.textContent)&&document.querySelector('.sp-actions button').getAttribute('onclick').includes('onboard(0,1)')`));
    check('No uncaught page errors',errors.length===0);
    check('Source remained unchanged during browser verification',sourceHash()===testedSourceHash);
    fs.writeFileSync(path.join(out,'verification.json'),JSON.stringify({checkedAt:new Date().toISOString(),sourceSha256:testedSourceHash,checks,errors,regression,limitations:['Chrome desktop engine with resized viewport; physical iPhone Safari and Rise host not tested.','Clinical scenario additions and synthetic DBP require educator review.']},null,2));
  }catch(e){console.error(e);fs.writeFileSync(path.join(out,'failure.txt'),String(e.stack)+'\n'+errors.join('\n'));process.exitCode=1}
  finally{try{await send('Browser.close',{},null)}catch{}browser.kill()}
})();
