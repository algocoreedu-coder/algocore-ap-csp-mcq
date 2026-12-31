'use strict';
const $=s=>document.querySelector(s), root=$('#main'), dialog=$('#modal');
let bank=initialBank;
const get=id=>bank.find(t=>t.id==id), safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), abc=[...'ABCD'], cls=(s,ok)=>ok?s:'';
const icons={go:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',book:'M12 6c-4-3-7-3-10-2v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2v15',clock:'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',flag:'M6 21V3h13l-3 5 3 5H6',checks:'M4 5h3m4 0h9M4 12l2 2 3-4m3 2h8M4 19h3m4 0h9',x:'M6 6l12 12M6 18 18 6',check:'m4 12 5 5L20 6',glass:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',zoom:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6M6 10h8m-4-4v8',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',history:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l4 2',down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',spark:'M12 2l2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8z',file:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h6',eye:'M2 12Q12-4 22 12 12 28 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',note:'M4 20h5L21 8l-5-5L4 15v5m10-15 5 5'};
const ic=(name)=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
const btn=(act,txt,kind='',val='',ext='')=>`<button class="btn ${kind}" data-act="${act}" data-v="${safe(val)}" ${ext}>${txt}</button>`;
const format=n=>n.toLocaleString('en-US');
function keyForLibrary(){
 if(privateBuild)return 'algocore.apcsp.mcq.local.1';
 if(!imported)return useSamples?'algocore.apcsp.samples.1':'algocore.apcsp.course.1';
 return 'algocore.apcsp.folder.1.'+bank.map(t=>t.id+'x'+t.qs.length).join('.');
}
let storageKey=keyForLibrary();
let db={active:null,keys:{},history:[]},readonly=false;
function warn(){readonly=true;$('#status').hidden=false;$('#status').textContent='This browser can’t save your progress. Download your results before closing the page.'}
function readProgress(){
 db={active:null,keys:{},history:[]};
 try{
  const v=localStorage.getItem(storageKey);
  if(!v)return;
  const data=JSON.parse(v);
  if (!Array.isArray(data.history) || !data.keys) throw Error();
  for (const t of [...data.history, data.active].filter(Boolean)) {
   const set=get(t.id);
   if(!set || !Array.isArray(t.order) || !t.order.length || !t.order.every(i=>Number.isInteger(i)&&set.qs[i]))throw Error();
  }
  // Older versions allowed empty overrides. Keep valid edits and all attempts.
  const keys={};
  for(const [name,value] of Object.entries(data.keys)){
   const [id,i]=name.split('-');
   if(/^\d+-\d+$/.test(name)&&validKey(get(id)?.qs[i],value))keys[name]=value;
  }
  db={...data,keys};
 }catch{warn()}
}
readProgress();
function save(){try{localStorage.setItem(storageKey,JSON.stringify(db))}catch{warn()}}
const answer=(id,i)=>db.keys[id+'-'+i]||get(id).qs[i].a;
const scored=t=>t.qs.reduce((n,q,i)=>n+Number(validKey(q,answer(t.id,i))),0);
const limits=(id,i)=>get(id).qs[i].k;
const ready=t=>scored(t)===t.qs.length;
const keyInfo=t=>t.practiceKey?'<p class="dim">This set uses an AI-prepared practice key. Read any question notes before answering.</p>':'';
const questionNote=q=>q.note?'<p class="notice question-note"><b>Question note</b><br>'+safe(q.note)+'</p>':'';
let total=bank.reduce((n,t)=>n+t.qs.length,0);
const full=()=>bank.reduce((n,t)=>n+scored(t),0);
let view='home',category='all',term='',current=null,review=false,config=null,backTo='home',previousFocus;
function toast(s){
 let el=$('#toast');if(dialog.open){el=$('#modalToast');if(!el){el=document.createElement('div');el.id='modalToast';el.setAttribute('role','alert');dialog.append(el)}}
 el.hidden=false;el.textContent=s;clearTimeout(el.hideTimer);el.hideTimer=setTimeout(()=>el.hidden=true,3600)
}
function pop(title,body,kind=''){
 if(!dialog.open)previousFocus=document.activeElement;
 dialog.className=kind;
 dialog.innerHTML=`<div class="dhead"><h2 id="mtitle">${safe(title)}</h2>${btn('close',ic('x'),'icon','','aria-label="Close"')}</div>${body}`;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function close(){if(dialog.open)dialog.close()}
dialog.addEventListener('close',()=>{if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true})});
function nav(which){
 view=which;close();const doing=which==='quiz'||which==='review';
 $('#nav').innerHTML=doing?btn('reference',ic('book')+'Reference sheet','link')+btn(review?'results':'home',ic('back')+(review?'Results':'Save & exit'),'soft'):
 btn('home',ic('book')+'Library',cls('on',view==='home'))+btn('history',ic('history')+'History',cls('on',which==='history'))+btn('help',ic('file')+'<span>Help</span>','help','','aria-label="Help and data"');
 document.body.classList.toggle('doing',doing);
 window.scrollTo(0,0);root.focus({preventScroll:true})
}
function home(){
 nav('home');const resume=db.active;
 root.innerHTML=`<section class="hero"><div class="picture"><img src="ap-csp-rover.webp" alt="A programmable rover follows a route across a grid toward an orange flag."></div>
 <div class="wrap"><div class="intro"><span class="eyebrow">AP Computer Science Principles</span><h1>Multiple-choice<br><em>practice</em></h1>
 <p>${resume?'In progress · '+safe(get(resume.id).title)+'<br>'+answered(resume)+' / '+resume.order.length+' answered':'Practice by topic or take a timed test. Get your score when you submit, then review and retry missed questions.'}</p>
 <div class="row">${resume?btn('resume','Resume practice '+ic('go'),'primary'):btn('quick','Start 10 questions '+ic('go'),'primary')}${imported?btn('load','Manage library','outline'):btn('browse','Browse sets','outline')}</div></div></div></section>
 <div class="band"><div class="wrap"><span>${ic('book')} <b>${bank.length}</b> sets</span><span>${ic('grid')} <b>${format(total)}</b> questions</span><span>${ic('checks')} <b>${format(full())}</b> auto-graded</span></div></div>
 <section class="wrap library" id="library"><div class="between"><h2>${imported?'My question sets':useSamples?'Sample questions':'Question library'}</h2><label class="search">${ic('glass')}<input id="search" placeholder="Search by set or topic…" aria-label="Search by set or topic" value="${safe(term)}"></label></div>
 <div id="filters" class="row"></div><div id="cards"></div></section>`;cards()
}
const filters={all:'All sets',topic:'By topic',exam:'Practice tests'};
function searchText(text){
 return text.toLowerCase()
  .replace(/\b(?:bi|big\s*idea)\s*([1-5])\b/g,'big idea $1')
  .replace(/\b(big idea [1-5])[\s-]+([ab])\b/g,'$1 part $2');
}
function matchingSets(){
 // Keep the number with "big idea" so a topic number elsewhere cannot match it.
 const words=searchText(term).match(/big idea [1-5]\b|part [ab]\b|\S+/g)||[];
 return bank.filter(t=>{
  if(category!=='all'&&category!==t.kind)return false;
  const text=searchText([t.tag,t.title,t.src,t.kind].join(' '));
  return words.every(word=>text.includes(word));
 });
}
function cards(){
 $('#filters').innerHTML=Object.entries(filters).map(([k,l])=>btn('filter',l,category===k?'on':'',k,'aria-pressed="'+(category===k)+'"')).join('');
 const arr=matchingSets();
 $('#cards').innerHTML=arr.map(t=>{
 const size=t.qs.length,res=db.active?.id===t.id,h=db.history.find(x=>x.id===t.id);
 return `<article class="set"><div class="between"><strong class="tag">${ic(t.kind==='topic'?'book':'file')}${safe(t.tag)}</strong><span class="tiny">${t.kind==='topic'?'Topic':'Practice test'}</span></div>
 <h3>${safe(t.title)}</h3><div class="meta"><b>${size} questions</b><span class="good">Auto-graded</span></div>
 <div class="between tail">${btn('setup','Set up '+ic('go'),'link',t.id)}${res?btn('resume','Resume','soft'):h?btn('past','Last attempt','history',db.history.indexOf(h)):btn('source','Details','history',t.id)}</div></article>`
 }).join('')||'<p class="empty">No sets match your search. Try another term or filter.</p>'
}
function source(id){const t=get(id);pop(t.title,`<p>${safe(t.src)}</p><p>All ${t.qs.length} questions are scored automatically.</p>${keyInfo(t)}
 ${t.id===11&&t.qs.length===847?'<p>One missing key in this set was supplied by the instructor after a review.</p>':''}
 <div class="row">${btn('key','View or edit key','soft',id)}${btn('setup','Set up','primary',id)}</div>`)}
function setup(id,timed=false){
 const t=get(id),n=t.qs.length;
 if(!ready(t))return pop('Answer key required','<p>'+keyError+'</p>');
 const sizes=[10,20,40,70].filter(v=>v<n); const exam=timed||t.kind==='exam';
 pop(t.title,`<p class="introtext">${safe(t.tag)} · ${n} questions · Auto-graded</p>
 ${keyInfo(t)}
 <fieldset><legend>Mode</legend><div class="two"><label class="choice"><input type="radio" name="mode" value="practice" ${!exam?'checked':''}> Practice</label><label class="choice"><input type="radio" name="mode" value="exam" ${exam?'checked':''}> Timed test</label></div></fieldset>
 <div class="two"><label>Questions<select id="count">${[...sizes,n].map(v=>'<option value="'+v+'" '+(v===(exam?n:Math.min(n,20))?'selected':'')+'>'+(v===n?'All · ':'')+v+'</option>').join('')}</select></label>
 <label>Order<select id="order"><option value="seq">Original order</option><option value="rand">Random order</option></select></label></div>
 <div class="two"><label>Starting position<input id="start" type="number" required min="1" max="${n}" value="1"></label><label id="timecontrol">Time (minutes)<input type="number" required min="1" max="1800" id="mins" value="120"></label></div>
 <p id="plan"></p>
 ${db.active?'<label class="notice row"><input id="replace" type="checkbox"> Discard my current attempt and start a new one</label>':''}
 <div class="row end">${btn('start','Start '+ic('go'),'primary',id)}</div>`);
 config=t;plan(true)
}
function plan(reset=false){
 const n=config.qs.length,num=+$('#count').value,exam=$('input[name=mode]:checked').value==='exam';
 const first=$('#start');first.disabled=$('#order').value==='rand'||num===n;first.max=n-num+1;
 if(first.disabled||reset&&+first.value>+first.max)first.value=1;
 $('#timecontrol').hidden=!exam;if(reset)$('#mins').value=Math.ceil(num*120/70);
 $('#plan').textContent=(first.disabled&&$('#order').value==='rand'?'Random selection of '+num+' questions.':'Positions '+first.value+' through '+(+first.value+num-1)+'.')+(exam?' The timer keeps running if you leave. Your test is submitted automatically when time runs out.':' You can check each answer if a key is available.')
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(id){
 if($('#replace')&&!$('#replace').checked)return toast('Confirm that you want to discard the current attempt, or resume it instead.');
 for(const s of ['#start','#mins'])if(!$(s).closest('label').hidden&&!$(s).reportValidity())return;
 const t=get(id),exam=$('input[name=mode]:checked').value==='exam';
 let ids=t.qs.map((_,i)=>i),first=+$('#start').value-1;
 if($('#order').value==='rand')shuffle(ids);
 begin(t.id,ids.slice(first,first+(+$('#count').value)),exam?+$('#mins').value:0)
}
function begin(id,order,minutes){
 if(!order.length || !ready(get(id)))return toast(keyError);
 current=db.active={id,order,pos:0,ans:{},flags:{},notes:{},shown:{},began:Date.now(),end:minutes?Date.now()+minutes*60000:0};save();review=false;quiz()
}
function answered(t){return t.order.filter(i=>t.ans[i]?.length===limits(t.id,i)).length}
const stamp=t=>new Date(t).toLocaleString('en-US',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'});
function time(){const s=Math.ceil(Math.max(0,current.end?current.end-Date.now():Date.now()-current.began)/1000);return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')}
function pic(v,n){return `<button class="paper" data-act="zoom" data-v="${safe(v)}" aria-label="Enlarge question ${n}"><img alt="Original question ${n}. Select to enlarge." src="${safe(assetURL('questions/'+v))}"></button>`}
function zoomQuestion(){
 const t=current,q=get(t.id).qs[qid()];
 showReader('Original question '+q.n+' · Page '+q.p,questionNote(q)+[...(q.ctx||[]),...q.imgs].map(x=>'<img src="'+safe(assetURL('questions/'+x))+'" alt="Question '+q.n+'">').join(''))
}
function reference(){
 if(!hasReference())return quickReference();
 const chapters=['Assignment, input, output and arithmetic','Logic and selection','Loops and lists','List operations','Procedures and robots','Robot movement'];
 const select='<select id="refPage" aria-label="Reference page">'+chapters.map((name,i)=>'<option value="'+(i+1)+'">'+(i+1)+' · '+name+'</option>').join('')+'</select>';
 showReader('AP CSP · Exam Reference Sheet','<img id="refImg" src="'+safe(assetURL('reference/1.png'))+'" alt="'+chapters[0]+'">',select);
 $('#refPage').onchange=e=>{const n=+e.target.value;$('#refImg').src=assetURL('reference/'+n+'.png');$('#refImg').alt=chapters[n-1];$('.viewer').scrollTo(0,0)}
}
function showReader(title,pages,select=''){
 const sizes=[100,125,150,175,200,250,300,350,400,450];
 const board='<div class="zoomtools" role="group" aria-label="Zoom controls">'+btn('resize','−','outline','-1','aria-label="Zoom out"')+'<output id="factor"></output>'+btn('resize','+','outline',1,'aria-label="Zoom in"')+btn('resize','Fit to width','link',0)+'</div>';
 pop(title,'<div class="readerbar">'+select+board+'</div><div class="viewer" tabindex="0" aria-label="Document viewer. Scroll to see more.">'+pages+'</div>','large');
 const box=$('.viewer');
 let level=0;
 function scale(step){
  level=step?Math.max(0,Math.min(sizes.length-1,level+step)):0;
  const old=box.scrollWidth,off=box.scrollLeft;
  box.style.setProperty('--zoom',sizes[level]+'%');$('#factor').textContent=sizes[level]+'%';
  box.scrollLeft=step?off*box.scrollWidth/old:0;
  $('.zoomtools [data-v="-1"]').disabled=!level;
  $('.zoomtools [data-v="1"]').disabled=level===sizes.length-1
 }
 dialog.querySelectorAll('.zoomtools [data-act]').forEach(b=>b.onclick=()=>scale(+b.dataset.v));
 level=Math.max(0,sizes.findIndex(p=>box.clientWidth*p>=Math.min(82000,box.clientWidth*250)))-1;scale(1)
}
function qid(){return current.order[current.pos]}
function assess(t,i){return !t.ans[i]?'blank':t.ans[i]===answer(t.id,i)?'right':'wrong'}
function grading(t){
 const stats={max:t.order.length,blank:0,right:0,wrong:0};
 for(const i of t.order)stats[assess(t,i)]++;
 return stats
}
function grid(){
 const t=current;
 return t.order.map((i,p)=>{const a=t.ans[i],active=t.pos===p,flag=t.flags[i],state=review?assess(t,i):a?.length===limits(t.id,i)?'answered':a?'partial':'';
 return `<button data-act="goto" data-v="${p}" class="num ${state} ${cls('here',active)} ${cls('marked',flag)}" aria-current="${active?'step':'false'}" aria-label="Question ${p+1}${a?', selected '+safe(a):''}${flag?', marked for review':''}">${p+1}</button>`}).join('')
}
function quiz(){
 const t=current,d=get(t.id),i=qid(),q=d.qs[i],n=t.order.length,multi=limits(t.id,i)>1;
 nav(review?'review':'quiz');
 const img=q.imgs?.map((src,k)=>pic(src,q.n)).join('')||'';
 root.innerHTML=`<section class="wrap session"><div class="between sesstop"><div><p class="kicker">${safe(d.tag)} · ${review?'Review':t.end?'Timed test':'Practice'}</p><h2>${safe(d.title)}</h2></div>
 ${review?btn('results','Results','soft'):'<span class="clock">'+ic('clock')+'<time id="timer">'+time()+'</time></span>'}</div>
 <div class="layout"><article class="paperbox"><div class="between qtop"><b>Question ${t.pos+1} / ${n}</b><span class="origin">Original #${q.n}${q.p?' · p. '+q.p:''}</span><div class="row">${btn('map',ic('grid'),'icon map','','aria-label="Question navigator"')}${btn('flag',ic('flag')+'<span>Mark for review</span>','flag '+cls('on',t.flags[i]),'','aria-pressed="'+!!t.flags[i]+'" aria-label="Mark for review"')}</div></div>
 <div class="question ${img?'haspaper':''}">${questionNote(q)}${q.ctx?.length?'<details open><summary>Shared information</summary>'+q.ctx.map(s=>pic(s,q.n)).join('')+'</details>':''}
 ${img?'<div class="sourceimg" lang="en">'+img+'</div>':'<h3 lang="en">'+safe(q.t)+'</h3>'}
 <div class="between hint"><b>${multi?'Select two answers':'Select one answer'}</b>${img?btn('full',ic('zoom')+'Enlarge','link'):''}</div>
 ${img&&multi&&!q.note?'<p class="origin orderhint">If choices are unlabeled, read A, B, C and D from left to right, then top to bottom.</p>':''}
 <div id="options" lang="en" class="${img?'letters':'words'}"></div>
 <div id="feedback" role="status"></div>
 <div class="between tools">${!review?btn('clear','Clear selection','link'):btn('key','Edit key','link',d.id)}${!review&&!t.end?btn('check',ic('check')+'Check answer','soft'):''}</div>
 <details class="notes" ${t.notes[i]?'open':''}><summary>${ic('note')} Your notes</summary><textarea id="memo" rows="3" maxlength="2000" placeholder="Write down your reasoning or a question to ask…" ${review?'readonly':''}>${safe(t.notes[i])}</textarea></details>
 </div><div class="between moves">${btn('prev',ic('back')+'Previous','outline','',t.pos===0?'disabled':'')}${t.pos+1<n?btn('next','Next '+ic('go'),'primary'):btn(review?'results':'submit',review?'Results':'Submit','primary')}</div></article>
 <aside id="sidebar"><div class="between"><b>Questions</b><span id="answered"></span></div><progress id="meter" max="${n}"></progress><div class="nums" id="grid"></div><div class="legend">${review?'Correct · Incorrect · Blank':'<span>Answered</span><span>Flagged</span>'}</div>
 ${btn(review?'results':'submit',review?'View results':'Submit','primary wide')}</aside>
 </div><div class="bottoms">${btn('map',ic('grid')+'<span id="bottomcount"></span>','link')}${btn(review?'results':'submit',review?'Results':'Submit','primary')}</div></section>`;
 refresh();const target=$('.num.here');if(target)$('#grid').scrollTop=Math.max(0,target.offsetTop-84);
}
function refresh(){
 const t=current,i=qid(),d=get(t.id),q=d.qs[i],a=t.ans[i]||'',key=answer(t.id,i),shown=(review||(!t.end&&t.shown[i]));
 $('#options').innerHTML=abc.map((k,idx)=>`<button class="option ${cls('selected',a.includes(k))} ${shown?(key.includes(k)?'correct':a.includes(k)?'incorrect':''):''}" data-act="answer" data-v="${k}" aria-pressed="${a.includes(k)}" ${review?'disabled':''}><b>${k}</b>${q.c?'<span>'+safe(q.c[idx])+'</span>':''}${shown&&key.includes(k)?ic('check'):shown&&a.includes(k)?ic('x'):''}</button>`).join('');
 $('#feedback').innerHTML=shown?'<p class="feedback '+(a===key?'right':'wrong')+'">'+(a===key?'Correct':!a?'Unanswered':'Incorrect')+(key.length===2?' · Correct choices are ':' · Correct choice is ')+key.split('').join(' and ')+(db.keys[d.id+'-'+i]?' · Custom key':'')+'</p>'+(q.why && db.keys[d.id+'-'+i]===undefined?'<p class="explanation">'+safe(q.why)+'</p>':''):'';
 $('#answered').textContent=answered(t)+' / '+t.order.length;$('#bottomcount').textContent=$('#answered').textContent;$('#meter').value=answered(t);const y=$('#grid').scrollTop;$('#grid').innerHTML=grid();$('#grid').scrollTop=y;
}
function choose(k){
 if(review||view!=='quiz')return;
 const t=current,i=qid(),a=t.ans[i]||'',l=limits(t.id,i);
 if(k&&a.includes(k))t.ans[i]=a.replace(k,'');
 else if(!k||l===1)t.ans[i]=k;
 else if(a.length<l)t.ans[i]=[...a,k].sort().join('');
 else return toast('You selected two answers. Deselect one before picking another.');
 delete t.shown[i];save();refresh();if(k)$('#options [data-v="'+k+'"]').focus({preventScroll:true})
}
function move(pos){if(pos<0||pos>=current.order.length)return;current.pos=pos;if(!review)save();quiz()}
function submit(){
 const t=current,n=t.order.length,done=answered(t),flags=Object.values(t.flags).filter(Boolean).length;
 pop('Submit your answers?',`<p>You answered <b>${done} of ${n}</b> questions. Incomplete or blank (${n-done}) · Marked for review (${flags})</p><p>All ${n} questions count toward your score. Blank or incomplete answers earn zero points. You can review the correct choices after submitting.</p><div class="row end">${btn('close','Go back','outline')}${btn('finish','Confirm submission','primary')}</div>`)
}
function finish(t,auto=false){
 if(!t||t!==db.active)return;
 t.finished=auto?t.end:Date.now();t.auto=auto;t.pos=0;db.history.unshift(t);db.history=db.history.slice(0,50);db.active=null;save();
 if(view==='quiz'&&current===t){current=t;results()}else{toast('Time’s up. Your attempt was saved in History.');if(view==='home')home();else if(view==='history')historyPage()}
}
function score(s){return s.right+' / '+s.max}
function percent(s){return (100*s.right/s.max).toLocaleString('en-US',{maximumFractionDigits:1})+'%'}
function results(){
 review=true;nav('results');const t=current,s=grading(t),d=get(t.id);
 root.innerHTML=`<section class="wrap results"><p class="kicker">${t.auto?'Time’s up':'Submitted'} · ${stamp(t.finished)}</p><h1>${safe(d.title)}</h1>
 <div class="summary"><div><span>Correct / total</span><strong>${score(s)}</strong></div><div><span>Score</span><strong>${percent(s)}</strong></div><div><span>Incorrect or incomplete</span><strong>${s.wrong}</strong></div><div><span>Unanswered</span><strong>${s.blank}</strong></div></div>
 <div class="row actions">${btn('inspect','Review answers','primary',0)}${s.wrong+s.blank?btn('retry','Retry missed questions','outline'):''}${btn('download',ic('down')+'Download CSV','link')}${btn('home','Back to library','link')}</div>
 <div class="between"><h2>Answer breakdown</h2>${btn('key','Answer key','soft',d.id)}</div>
 <p class="dim">Each correct answer earns one point. On two-answer questions, both choices must be correct.</p>${keyInfo(d)}
 <div class="table"><table><thead><tr><th>Question</th><th>Original no.</th><th>Your answer</th><th>Correct answer</th><th>Result</th></tr></thead><tbody>${t.order.map((i,p)=>`<tr><td>${btn('inspect','#'+(p+1)+(t.flags[i]?' ⚑':''),'link',p)}</td><td>${d.qs[i].n}</td><td>${safe(t.ans[i]||'—')}</td><td>${safe(answer(d.id,i))}</td><td class="${assess(t,i)}">${({right:'Correct',wrong:'Incorrect',blank:'Unanswered'})[assess(t,i)]}</td></tr>`).join('')}</tbody></table></div></section>`
}
function historyPage(){
 nav('history');root.innerHTML=`<section class="wrap results"><h1>Practice history</h1><p class="dim">This browser keeps your 50 most recent attempts.</p>${db.active?btn('resume','Resume · '+safe(get(db.active.id).title),'primary'):''}
 ${db.history.length?db.history.map((t,i)=>`<article class="set timeline"><div><p class="kicker">${stamp(t.finished)} · ${t.order.length} questions</p><h3>${safe(get(t.id).title)}</h3></div><b>${score(grading(t))}</b>${btn('past','View results '+ic('go'),'soft',i)}</article>`).join(''):'<p class="empty">You haven’t submitted any attempts yet.</p>'}${btn('home','Back to library','link')}</section>`
}
function keyEditor(id){
 if(db.active?.id==id)return pop('This set is in progress','<p>Submit your current attempt before viewing or editing this answer key.</p>'+btn('resume','Resume','primary'));
 const d=get(id);pop('Answer key · '+d.title,`<p>Enter one <b>original question number</b> and answer per line, such as <b>1 A</b> or <b>131 BD</b>. Use <b>-</b> to restore the original key. Omitted lines stay unchanged.</p>
 <p>Changes apply only in this browser and update the scores of saved attempts.</p>
 <textarea id="keyText" rows="9" aria-label="Answer key" spellcheck="false">${safe(d.qs.map((q,i)=>q.n+' '+answer(id,i)).join('\n'))}</textarea><div class="row end">${btn('close','Close','outline')}${btn('keysSave','Save key','primary',id)}</div>`)
}
function storeKeys(id){
 const d=get(id),diff={},seen=new Set();
 for(let row of $('#keyText').value.toUpperCase().split(/\r?\n/)){
  if(!row.trim())continue;
  const m=row.trim().match(/^(\d+)[\s.:=]+([A-D](?:[ +,]*[A-D])?|-)$/),i=d.qs.findIndex(q=>q.n===Number(m?.[1]));
  if(!m||i<0||seen.has(i))return toast('Invalid line or repeated question number · '+row.slice(0,22));
  let key=m[2]==='-'?d.qs[i].a:[...m[2].replace(/[^A-D]/g,'')].sort().join('');
  if(!validKey(d.qs[i],key))return toast('Question '+m[1]+' requires '+(d.qs[i].k===2?'two different choices.':'one choice.'));
  seen.add(i);diff[id+'-'+i]=key
 }
 for(let [k,key] of Object.entries(diff))if(key===d.qs[+k.split('-')[1]].a)delete db.keys[k];else db.keys[k]=key;
 save();close();toast('Answer key updated');if(view==='home'){category='all';home()}else if(view==='history')historyPage();else if(view==='review')quiz();else results();
}
function download(name,content,type){
 const blob=new Blob([content],{type}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function exportWork(){
 const t=current,d=get(t.id),rows=[['Set','Position','Original question','Your answer','Answer key','Status','Flagged','Notes'],...t.order.map((i,k)=>[d.title,k+1,d.qs[i].n,t.ans[i]||'',answer(d.id,i),assess(t,i),t.flags[i]?'x':'',t.notes[i]||''])];
 const csv=rows.map(r=>r.map(s=>'"'+String(s).replace(/^[\s]*[=+@-]/,v=>"'"+v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
 download('AP-CSP-'+t.id+'-'+t.finished+'.csv','\uFEFF'+csv,'text/csv;charset=utf-8')
}
function help(){
 pop('Help and data',`<h3>Getting started</h3>
 <p>Choose a set, the number of questions and a starting position. The original numbers let you find the questions in your materials. Older practice sets may differ from the current exam.</p>
 ${privateBuild?'':'<p>'+(useSamples?'<a href="index.html">Open the full question library</a>':'<a href="?library=samples">Open the 50 extra practice questions</a>')+'</p>'+btn('load',imported?'Manage local library':'Load my questions','soft')}
 <h3>During practice</h3>
 <p>Use A, B, C or D to choose an answer. Use the arrow keys to move between questions. The orange marker flags a question for review. In a timed test, the timer keeps running when you leave or open the reference sheet.</p>
 <p>${hasReference()?'Open Reference sheet to read the six pages of your AP CSP Exam Reference Sheet (© 2025 College Board). Select an image to enlarge it and use + or − to adjust the zoom.':'Open Reference sheet for an AlgoCore guide to AP pseudocode.'}</p>
 <h3>Scoring and review</h3>
 <p>All ${format(total)} questions are scored automatically. Practice mode lets you check each answer immediately. Timed tests show correct answers after submission. Both choices must match on a two-answer question. A blank or incomplete answer earns zero points.</p>
 <p>You can review the key in Details or in your results. Percentages show your performance on this practice set and do not predict an AP score.</p>
 <h3>Saved work</h3>
 <p>Progress, notes and custom keys are stored in this browser on this device. Use History to download a submitted attempt.${imported?' Reopen the same imported library after a refresh to continue.':''}</p>
 <div class="row">${btn('exportKeys',ic('down')+'Export custom keys','soft')}<label class="btn outline">Import answer keys<input type="file" id="importKeys" accept=".json" hidden></label></div>
 <details><summary>Question sources</summary><ol>${bank.map(t=>'<li>'+safe(t.title)+' · '+safe(t.src)+'</li>').join('')}</ol></details>`)
}
async function importKeys(file){
 if(!file)return;if(db.active)return toast('Finish your current attempt before importing an answer key.');
 try{
  if(file.size>500000)throw Error();
  const obj=JSON.parse(await file.text());if(obj.format!=='AC-CSP-1'||!obj.keys||Array.isArray(obj.keys)||typeof obj.keys!=='object')throw Error();
  const changes={};for(const [key,v] of Object.entries(obj.keys)){
   if(!/^\d+-\d+$/.test(key)||typeof v!=='string')throw Error();
   const [t,i]=key.split('-'),value=[...v].sort().join('');
   if(!validKey(get(t)?.qs[i],value))throw Error();
   changes[key]=value
  }
  if(confirm('Replace all custom keys for this library in this browser with the imported keys?')){db.keys=changes;save();home();toast('Answer keys imported')}
 }catch{toast('Invalid answer key file. Your current keys have not changed.')}
}
function tick(){
 const active=db.active;
 if(active?.end&&Date.now()>=active.end){finish(active,true);return}
 const el=$('#timer');if(el&&current){el.textContent=time();el.classList.toggle('wrong',!!current.end&&current.end-Date.now()<300000)}
}
function retry(){
 if(db.active&&!confirm('Discard your current attempt to retry missed questions?'))return;
 begin(current.id,current.order.filter(i=>['wrong','blank'].includes(assess(current,i))),0)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const v=b.dataset.v,t=current;
 if(t&&view==='quiz'&&t.end&&Date.now()>=t.end){tick();return}
 switch(b.dataset.act){
  case 'load':manageSets();break;
  case 'pickFolder':$('#folderInput').click();break;
  case 'pickFile':$('#packInput').click();break;
  case 'pack':savePack();break;
  case 'samples':selectLibrary(null);break;
 case 'home':home();break;case 'history':historyPage();break;case 'help':help();break;
 case 'browse':$('#library').scrollIntoView();$('#search').focus({preventScroll:true});break;
 case 'filter':category=v;cards();break;case 'source':source(+v);break;case 'setup':setup(+v);break;
 case 'key':keyEditor(+v);break;case 'keysSave':storeKeys(+v);break;
 case 'quick':{
  const pool=matchingSets().filter(t=>t.qs.length>=10&&ready(t)).map(t=>({id:t.id,ids:t.qs.map((q,i)=>i)}));
  if(!pool.length)return toast('No matching set has 10 questions. Change the search or filter.');
  const b=shuffle(pool)[0];begin(b.id,shuffle(b.ids).slice(0,10),0);break;
 }
 case 'resume':current=db.active;review=false;quiz();tick();break;case 'start':start(+v);break;
 case 'close':close();break;case 'prev':move(t.pos-1);break;case 'next':move(t.pos+1);break;
 case 'inspect':review=true;move(+v);break;case 'goto':move(+v);break;case 'answer':choose(v);break;case 'clear':choose('');break;
 case 'check':if(t.ans[qid()]?.length!==limits(t.id,qid()))return toast('Select the required number of answers.');t.shown[qid()]=true;save();refresh();break;
 case 'flag':t.flags[qid()]=!t.flags[qid()];save();b.classList.toggle('on',t.flags[qid()]);b.setAttribute('aria-pressed',!!t.flags[qid()]);refresh();break;
 case 'map':pop('Question navigator','<div class="nums">'+grid()+'</div>');dialog.querySelector('.here')?.scrollIntoView({block:'nearest'});break;
 case 'submit':submit();break;case 'finish':finish(t);break;case 'results':results();break;
 case 'past':current=db.history[+v];review=true;results();break;case 'retry':retry();break;case 'download':exportWork();break;
 case 'exportKeys':download('AlgoCore-AP-CSP-keys.json',JSON.stringify({format:'AC-CSP-1',keys:db.keys}),'application/json');break;
 case 'zoom':case 'full':zoomQuestion();break;
 case 'reference':reference();break;
 }
});
document.addEventListener('input',e=>{const v=e.target;if(v.id==='search'){term=v.value;cards()}if(v.id==='memo'){current.notes[qid()]=v.value;save()}if(v.id==='start')plan()});
document.addEventListener('change',e=>{if(e.target.matches('#count,#order,[name=mode]'))plan(true);if(e.target.id==='importKeys')importKeys(e.target.files[0]);if(['folderInput','packInput'].includes(e.target.id))loadData(e.target)});
document.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('textarea,input,select')||!['quiz','review'].includes(view))return;
 if(view==='quiz'&&current.end&&Date.now()>=current.end){tick();return}
 if(abc.includes(e.key.toUpperCase())&&!e.repeat)choose(e.key.toUpperCase());
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(current.pos+(e.key==='ArrowLeft'?-1:1))}
});
function openInitialLibrary(){
 if(useSamples&&linkParams.get('topic')==='bi1')term='Big Idea 1';
 home();tick();
 if(privateBuild)return;
 // Previously shared ?library=local links now open the hosted course too.
 if(linkParams.get('library')==='import')return manageSets();
 if(term)$('#library').scrollIntoView();
 // Classroom links open setup only. Starting or replacing an attempt requires a click.
 const slug=linkParams.get('set');
 const set=slug&&initialBank.find(t=>t.slug===slug||String(t.id)===slug);
 if(set&&db.active?.id!==set.id)setup(set.id,useSamples);
}
if(!bank.length){
 root.innerHTML='<section class="wrap results"><h1>Question library unavailable</h1><p>Reload this page to try again.</p></section>'
}else if(bank.every(t=>t.qs.every(q=>validKey(q,q.a)))){
 openInitialLibrary();setInterval(tick,1000);window.addEventListener('pageshow',tick);document.addEventListener('visibilitychange',tick)
}else{
 root.innerHTML='<section class="wrap results"><h1>Answer key required</h1><p>'+keyError+'</p></section>'
}
