'use strict';
// The deployed bank and the short classroom sets have separate histories.
// Any additional user-selected files are parsed as data in this tab.
const privateBuild = document.documentElement.hasAttribute('data-local-library');
const linkParams = new URLSearchParams(location.search);
const useSamples = !privateBuild && (
  linkParams.get('library')==='samples' || linkParams.get('topic')==='bi1' ||
  window.QUIZZES?.some(t=>t.slug && t.slug===linkParams.get('set'))
);
const initialBank = (privateBuild || useSamples ? window.QUIZZES : window.PRACTICE_SETS) || [];
let imported = null;
const hasReference = () => imported ? imported.hasReference : !useSamples;
const urls = new Map();

function releaseImages() {
  for (const url of urls.values()) URL.revokeObjectURL(url);
  urls.clear();
}
function assetURL(name) {
  if (!imported) return privateBuild ? name : 'published/'+name;
  const file = imported.images.get(name);
  if (!file) return '';
  if (!urls.has(name)) urls.set(name, URL.createObjectURL(file.slice(0, file.size, 'image/png')));
  return urls.get(name);
}
function requireData(ok, message = 'The selected folder contains an invalid question bank.') {
  if (!ok) throw new Error(message);
}
// Enforce the same invariant for the bundled library, private imports and edits.
function validKey(q, value) {
  return !!q && (q.k===1 || q.k===2) && typeof value==='string'
    && /^[A-D]{1,2}$/.test(value) && value.length===q.k
    && value===[...new Set(value)].sort().join('');
}
const keyError='This library has missing or invalid answer keys. Choose the updated ap-csp-mcq folder. To use a single file, save a new .apcsp file from that folder.';
function validateSets(sets, images) {
  requireData(Array.isArray(sets) && sets.length > 0 && sets.length <= 300);
  const ids = new Set(), files = new Map();
  const isText = x => typeof x === 'string';
  const number = x => Number.isSafeInteger(x) && x > 0;
  for (const t of sets) {
    requireData(t && number(t.id) && !ids.has(t.id) && [t.title,t.tag,t.src].every(isText));
    requireData(['topic','exam'].includes(t.kind) && Array.isArray(t.qs) && t.qs.length && t.qs.length <= 10000);
    requireData(t.practiceKey==null || typeof t.practiceKey==='boolean');
    ids.add(t.id);
    const numbers = new Set();
    for (const q of t.qs) {
      requireData(q && number(q.n) && !numbers.has(q.n) && [1,2].includes(q.k));
      numbers.add(q.n);
      requireData(isText(q.t) && (q.note==null || isText(q.note)));
      requireData(validKey(q,q.a),keyError);
      requireData(q.why==null || isText(q.why));
      requireData(q.p==null || number(q.p));
      requireData(q.ctx==null || Array.isArray(q.ctx));
      requireData(q.c==null || (Array.isArray(q.c) && q.c.length===4 && q.c.every(isText)));
      requireData(q.imgs==null ? !!(q.t && q.c) : (Array.isArray(q.imgs) && q.imgs.length>0));
      for (const file of [...(q.imgs||[]),...(q.ctx||[])]) {
        requireData(isText(file) && /^[a-zA-Z0-9_-]+\.png$/.test(file));
        const key='questions/'+file;
        requireData(images.get(key)?.size,'Missing or empty question images. Select the complete folder including questions/.');
        files.set(key, images.get(key));
      }
    }
  }
  let hasReference = true;
  for (let i=1; i<=6; i++) {
    const key='reference/'+i+'.png';
    if (images.get(key)?.size) files.set(key,images.get(key));
    else hasReference=false;
  }
  return {sets, images:files, hasReference};
}
async function readFolder(files) {
  const images = new Map();
  let source;
  for (const file of files) {
    const path=file.webkitRelativePath.split('/').slice(1).join('/');
    if (path==='bank.js') source=file;
    else if (/^(?:questions|reference)\/[A-Za-z0-9_-]+\.png$/.test(path)) images.set(path,file);
  }
  requireData(source,'Choose the ap-csp-mcq folder containing bank.js and the questions folder.');
  requireData(source.size < 16*1024*1024,'The question bank file is too large.');
  const text=(await source.text()).trim();
  requireData(/^window\.QUIZZES\s*=/.test(text),'Expected a question library in bank.js.');
  const raw=text.replace(/^window\.QUIZZES\s*=\s*/, '').replace(/;\s*$/, '');
  return validateSets(JSON.parse(raw),images);
}

// A portable file lets a teacher load the same private set on a device
// whose browser cannot select folders. It is created only on request.
async function readPack(file) {
  const head=await file.slice(0,12).text();
  requireData(/^ACP1[0-9]{8}$/.test(head),'Choose an AlgoCore .apcsp file or use the folder option.');
  const size=Number(head.slice(4));
  requireData(size>0 && size<16*1024*1024 && size+12<=file.size);
  const {sets,entries}=JSON.parse(await file.slice(12,12+size).text());
  requireData(Array.isArray(entries) && entries.length<=30000);
  const images=new Map();
  let offset=12+size;
  for(const [name,n] of entries) {
    requireData(typeof name==='string' && Number.isSafeInteger(n) && n>0 && offset+n<=file.size);
    images.set(name,file.slice(offset,offset+n,'image/png'));
    offset+=n;
  }
  requireData(offset===file.size);
  return validateSets(sets,images);
}
function savePack(){
  if(!imported) return;
  const entries=Array.from(imported.images,([key,file])=>[key,file.size]);
  const manifest=new Blob([JSON.stringify({sets:imported.sets,entries})]);
  if(manifest.size>=16*1024*1024) return toast('This library is too large for a single file.');
  const file=new Blob(['ACP1',String(manifest.size).padStart(8,'0'),manifest,...imported.images.values()]);
  download('AlgoCore-AP-CSP.apcsp',file,'application/octet-stream');
}
function manageSets(){
  const intro=imported
    ? '<p><b>'+format(total)+' auto-graded questions</b> are open in this tab. Reload the library after refreshing the page to resume a saved attempt. Timers keep running.</p>'
    : '<p>Choose your <b>ap-csp-mcq</b> folder. It should contain <b>bank.js</b>, <b>questions/</b> and, if available, <b>reference/</b>. Each question needs a complete answer key.</p>';
  const extra=imported
    ? '<hr><p>For another device, save your questions and images as a single private file. This file contains answer keys. Keep it private.</p><div class="row">'+btn('pack','Save .apcsp file','soft')+btn('samples',useSamples?'Use sample sets':'Return to question library','link')+'</div>'
    : '<p class="dim">On a phone or tablet, use a private .apcsp file saved after opening the folder on a computer.</p>';
  pop(imported?'Your local library':'Load your questions',intro+
      '<div class="row">'+btn('pickFolder','Choose folder','primary')+btn('pickFile','Open .apcsp file','outline')+'</div>'+
      '<p class="notice">The browser may call this an upload. This page reads the files on your device and does not send them to a server. Choose only the question folder.</p>'+
      '<div id="importMessage" role="status"></div>'+extra);
}
function selectLibrary(data) {
  releaseImages();
  imported=data;
  bank=imported?imported.sets:initialBank;
  total=bank.reduce((n,t)=>n+t.qs.length,0);
  storageKey=keyForLibrary();
  current=null; config=null; review=false; category='all'; term='';
  readProgress();
  home();tick();
  toast(imported?'Loaded '+format(total)+' questions on this device.':'Question library restored.');
}
async function loadData(input){
  const files=Array.from(input.files);
  input.value='';
  if(!files.length) return;
  const label=$('#importMessage');
  if(!label)return;
  label.textContent='Checking the selected files…';
  const controls=dialog.querySelectorAll('button:not([data-act=close])');
  controls.forEach(b=>b.disabled=true);
  try{
    const data=await (input.id==='folderInput'?readFolder(files):readPack(files[0]));
    if(dialog.open && label.isConnected) selectLibrary(data);
  }catch(e){
    if(label.isConnected)label.textContent=e instanceof SyntaxError || e instanceof TypeError?'The file format is invalid. Your library has not changed.':e.message;
  }finally{controls.forEach(b=>b.disabled=false)}
}
function quickReference(){
 pop('AP CSP · Pseudocode guide',
 '<h3>Variables and expressions</h3><p><code>x ← 5</code> stores 5 in x. The expression <code>x = 5</code> tests equality. <code>a MOD b</code> gives the remainder for nonnegative a and positive b.</p>'+
 '<h3>Decisions and loops</h3><p><code>IF</code> runs the selected branch. <code>REPEAT UNTIL</code> checks the condition before each pass and stops when it is true.</p>'+
 '<h3>Lists and procedures</h3><p>The first element is at index 1. <code>APPEND</code> adds an item at the end. <code>REMOVE</code> deletes the item at a given index. <code>RETURN</code> ends the procedure and passes back a value.</p>'+
 '<h3>Robots and probability</h3><p>A forward move takes the robot one square. A left or right turn rotates it 90 degrees in place. <code>RANDOM(a, b)</code> includes both endpoints and gives each integer equal probability.</p>');
}
