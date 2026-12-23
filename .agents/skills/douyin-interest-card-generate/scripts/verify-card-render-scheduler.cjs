#!/usr/bin/env node
// Adapter contract: standalone createCardRenderScheduler({ onTick, ... }) TS module,
// with start/suspend/resume/wake/stop/setFrameRate. Requires Node >= 22.13.
// Executes the supplied implementation in a controlled VM; no game/host/GPU claim.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const {stripTypeScriptTypes}=require('node:module');
const usage='Usage: node verify-card-render-scheduler.cjs /absolute/card-render-loop.ts [original.ts]\nAdapter: standalone createCardRenderScheduler; no runtime imports; start/suspend/resume/wake/stop/setFrameRate methods; Node >=22.13.';
if(process.argv.includes('--help')){console.log(usage);process.exit(0)}
const generated=process.argv[2] && path.resolve(process.argv[2]);
if (!generated){console.error(usage);process.exit(2)}
const original=process.argv[3] && path.resolve(process.argv[3]);
function adapterError(message){return Object.assign(new Error('[ADAPTER_UNSUPPORTED] '+message+'; extend the mock/adapter for this source shape. This is not a lifecycle behavior failure.'),{code:'ADAPTER_UNSUPPORTED'})}
if(typeof stripTypeScriptTypes!=='function'){console.error('Adapter requires Node >=22.13 with stripTypeScriptTypes');process.exit(2)}
function setup(file,{backend='native',documentHidden=false,initialHidden=false,onTick,schedulerOptions={}}={}) {
 let rafFrozen=backend==='frozen'; let now=1000,id=-1,visible=!initialHidden,renderRequests=0,timerCancels=0,mr=0; const jobs=new Map(),ticks=[],logs=[],cancelled=[];
 const add=(kind,fn,ms,repeat=0)=>{const n=++id;jobs.set(n,{id:n,kind,fn,at:now+Math.max(0,ms||0),repeat});return n};
 const cancel=n=>{const j=jobs.get(n);if(j)cancelled.push(j);jobs.delete(n)};
 const c={Date:{now:()=>now},document:{hidden:documentHidden},console:{log:(...x)=>logs.push(x),warn:(...x)=>logs.push(x)},setTimeout:(fn,ms)=>add('timer',fn,ms),clearTimeout:n=>{timerCancels++;cancel(n)},setInterval:(fn,ms)=>add('interval',fn,ms,ms),clearInterval:cancel};
 if(backend==='native'||backend==='frozen'||backend==='uncancellable'){c.requestAnimationFrame=fn=>{renderRequests++;return add('raf',fn,rafFrozen?Infinity:17)};if(backend!=='uncancellable')c.cancelAnimationFrame=cancel}
 if(backend==='timer-polyfill') {
  // Same scheduling/cancellation relationship as the original minified _raf/_caf.
  c.requestAnimationFrame=fn=>{renderRequests++;const n=Math.max(mr+16,now);return c.setTimeout(()=>fn(mr=n),n-now)};
  c.cancelAnimationFrame=n=>c.clearTimeout(n);
 }
 let input;try{input=fs.readFileSync(file,'utf8')}catch(e){throw adapterError('Cannot read '+file+' ('+e.code+')')}
 let script;try{const source=stripTypeScriptTypes(input).replace(/^export /gm,'');script=new vm.Script(source+'\nglobalThis.factory=typeof createCardRenderScheduler === "function" ? createCardRenderScheduler : undefined;',{filename:file})}catch(e){throw adapterError(file+': expected a standalone TS module without runtime imports ('+e.message+')')}
 c.require=n=>{throw adapterError(file+': import '+n+' is not mocked')};
 vm.createContext(c);script.runInContext(c,{timeout:1000});
 if(typeof c.factory!=='function')throw adapterError(file+': expected top-level createCardRenderScheduler');
 let s;s=c.factory({isVisible:()=>visible,initiallySuspended:initialHidden,...schedulerOptions,onTick:(dt,t,frozen)=>{ticks.push({dt,t,frozen});onTick?.(s)}});
 const missing=['start','suspend','resume','wake','stop','setFrameRate'].filter(n=>typeof s?.[n]!=='function');if(missing.length)throw adapterError(file+': scheduler result is missing methods: '+missing.join(', '));
 // A page may apply host visibility via the existing suspend interface before start.
 if(initialHidden)s.suspend();
 const advance=ms=>{const end=now+ms;let n=0;while(true){const j=[...jobs.values()].filter(j=>j.at<=end).sort((a,b)=>a.at-b.at||a.id-b.id)[0];if(!j)break;if(++n>20000)throw Error('event budget');now=j.at;if(j.repeat)j.at+=j.repeat;else jobs.delete(j.id);j.fn(now)}now=end};
 return {s,c,jobs,ticks,logs,cancelled,advance,setRafFrozen:v=>rafFrozen=v,jumpClock:ms=>now+=ms,setVisible:v=>visible=v,hide(){visible=false;s.suspend()},show(){visible=true;s.resume()},renderRequests:()=>renderRequests,timerCancels:()=>timerCancels,extraTimer:fn=>add('unrelated',fn,50)};
}
const tests=[];const test=(name,fn)=>tests.push({name,fn});
for(const backend of ['native','timer-polyfill','missing','frozen','uncancellable']) {
 test(backend+': hide/wake/start remain quiescent; show resumes',file=>{const f=setup(file,{backend});f.s.start();f.advance(200);assert(f.ticks.length>0);f.hide();const n=f.ticks.length;assert.equal(f.jobs.size,0);f.s.wake();f.s.start();f.advance(4000);assert.equal(f.ticks.length,n);assert.equal(f.jobs.size,0);f.show();f.advance(200);assert(f.ticks.length>n);f.s.stop()});
 test(backend+': repeated lifecycle maintains one continuation',file=>{const f=setup(file,{backend});f.s.start();for(let i=0;i<10;i++){f.advance(150);f.hide();f.hide();assert.equal(f.jobs.size,0);f.show();const ids=[...f.jobs.keys()];f.show();f.s.start();assert.deepEqual([...f.jobs.keys()],ids)}f.s.stop();assert.equal(f.jobs.size,0)});
 test(backend+': cancelled callbacks cannot mutate new generation',file=>{const f=setup(file,{backend});f.s.start();f.advance(200);const old=[...f.jobs.values()];f.hide();f.advance(20);f.show();const ids=[...f.jobs.keys()],n=f.ticks.length;for(const j of old)j.fn();assert.deepEqual([...f.jobs.keys()],ids);assert.equal(f.ticks.length,n);f.advance(200);assert(f.ticks.length>n);f.hide();assert.equal(f.jobs.size,0)});
 test(backend+': hide from onTick cannot rearm',file=>{const f=setup(file,{backend,onTick:s=>s.suspend()});f.s.start();f.advance(300);assert.equal(f.ticks.length,1);assert.equal(f.jobs.size,0)});
}
test('rAF without cancelAnimationFrame uses cancellable Timer fallback',file=>{const f=setup(file,{backend:'uncancellable'});f.s.start();f.advance(200);assert(f.ticks.length>0);assert.equal(f.renderRequests(),0,'do not register frames that the host cannot cancel');f.hide();assert.equal(f.jobs.size,0);f.show();f.advance(100);assert(f.ticks.length>0);f.s.stop();assert.equal(f.jobs.size,0)});
test('stale native rAF cannot erase new handle before immediate hide',file=>{const f=setup(file);f.s.start();f.advance(100);const old=[...f.jobs.values()].find(j=>j.kind==='raf');assert(old);f.hide();f.show();old.fn();f.hide();assert.equal(f.jobs.size,0,'immediate hide must cancel the new rAF handle even after a stale callback')});
test('hide before first start remains hidden until show',file=>{const f=setup(file);f.hide();f.s.start();f.advance(200);assert.equal(f.ticks.length,0);assert.equal(f.jobs.size,0);f.show();f.advance(100);assert(f.ticks.length>0)});
test('late creation with host suspend before start remains quiescent',file=>{const f=setup(file,{initialHidden:true});f.s.start();f.advance(200);assert.equal(f.ticks.length,0);assert.equal(f.jobs.size,0);f.show();f.advance(100);assert(f.ticks.length>0)});
test('document.hidden cannot override host hide',file=>{const f=setup(file);f.s.start();f.advance(170);f.hide();const n=f.ticks.length;f.c.document.hidden=false;f.advance(5000);assert.equal(f.ticks.length,n);assert.equal(f.jobs.size,0)});
test('document.hidden=true still clears probe interval',file=>{const f=setup(file,{documentHidden:true});f.s.start();f.advance(170);f.hide();assert.equal(f.jobs.size,0)});
test('watchdog-cancelled rAF cannot consume fallback ticket',file=>{const f=setup(file,{backend:'frozen'});f.s.start();const old=[...f.jobs.values()].find(j=>j.kind==='raf').fn;f.advance(100);const ids=[...f.jobs.keys()];old();assert.deepEqual([...f.jobs.keys()],ids);assert.equal(f.ticks.length,0);f.advance(16);assert.equal(f.ticks.length,1)});
test('cancelled revive probe cannot orphan the current probe',file=>{const f=setup(file,{backend:'frozen'});f.s.start();f.advance(200);const old=[...f.jobs.values()].find(j=>j.kind==='timer'&&j.at>1000);assert(old,'revive probe is armed');f.hide();f.advance(20);f.show();f.advance(200);old.fn();f.hide();assert.equal(f.jobs.size,0,'stale probe must not clear a newer probe handle')});
test('short hide does not advance physics catch-up',file=>{const f=setup(file);f.s.start();f.advance(170);f.hide();f.advance(100);f.show();f.advance(17);assert(f.ticks.at(-1).dt<=1/60+1e-9, 'resume frame must advance at most one normal 60fps step')});
test('missing rAF: hide cancels first fallback handle zero',file=>{const f=setup(file,{backend:'missing'});f.s.start();assert(f.jobs.has(0));f.hide();assert.equal(f.jobs.size,0)});
test('stale interval after show cannot interfere when the new loop stalls',file=>{const f=setup(file,{backend:'frozen'});f.s.start();f.advance(200);const old=[...f.jobs.values()].filter(j=>j.kind==='interval');f.hide();f.show();f.jumpClock(3000);const ids=[...f.jobs.keys()];for(const j of old)j.fn();assert.deepEqual([...f.jobs.keys()],ids,'old interval must not invalidate the new loop');f.hide();assert.equal(f.jobs.size,0)});
test('configured maxDt is preserved on low-FPS resume',file=>{const f=setup(file,{schedulerOptions:{maxFps:12,maxDt:1/120}});f.s.start();f.advance(200);f.hide();f.advance(100);f.show();const n=f.ticks.length;f.advance(100);assert(f.ticks.length>n);assert(f.ticks.slice(n).every(x=>x.dt<=1/120+1e-9))});
test('stop is terminal even before start',file=>{for(const started of [false,true]){const f=setup(file);if(started){f.s.start();f.advance(100)}f.s.stop();const n=f.ticks.length;f.s.start();f.s.resume();f.s.wake();f.advance(1500);assert.equal(f.ticks.length,n);assert.equal(f.jobs.size,0)}});
test('unrelated timer survives hide',file=>{const f=setup(file);let n=0;f.s.start();f.extraTimer(()=>n++);f.hide();f.advance(60);assert.equal(n,1)});
test('dynamic frame rate remains effective after resume',file=>{const f=setup(file);f.s.start();f.s.setFrameRate(12);f.advance(1000);const before=f.ticks.length;assert(before>=10&&before<=13);f.hide();f.advance(100);f.show();const n=f.ticks.length;f.advance(1000);assert(f.ticks.length-n>=10&&f.ticks.length-n<=13);f.s.setFrameRate(60);const m=f.ticks.length;f.advance(1000);assert(f.ticks.length-m>=55)});
test('timer-polyfill cancellation actually reaches clearTimeout (handle 0)',file=>{const f=setup(file,{backend:'timer-polyfill'});f.s.start();assert(f.jobs.has(0));f.hide();assert.equal(f.jobs.size,0);assert(f.timerCancels()>0)});
test('foreground fallback retries rAF after the host rAF recovers',file=>{const f=setup(file,{backend:'frozen'});f.s.start();f.advance(250);assert(f.ticks.length>0);const before=f.renderRequests();f.setRafFrozen(false);f.advance(2500);assert(f.renderRequests()>before,'foreground rAF retry must be preserved');assert([...f.jobs.values()].some(j=>j.kind==='raf'),'recovered loop returns to rAF without hide/show');f.hide();assert.equal(f.jobs.size,0)});
test('watchdog fallback cancelled before its first tick cannot arm a revive probe',file=>{const f=setup(file,{backend:'frozen'});f.s.start();f.advance(101);const old=[...f.jobs.values()].find(j=>j.kind==='timer');assert(old);f.hide();f.show();const ids=[...f.jobs.keys()],n=f.ticks.length;old.fn();assert.deepEqual([...f.jobs.keys()],ids,'stale watchdog fallback must not register a fresh probe');assert.equal(f.ticks.length,n);f.hide();assert.equal(f.jobs.size,0)});
try{
const targets={...(original?{original}:{}),generated};const results=tests.map(({name,fn})=>{const row={name};for(const [side,file]of Object.entries(targets)){try{fn(file);row[side]='PASS'}catch(e){if(e.code==='ADAPTER_UNSUPPORTED')throw e;row[side]='FAIL';row[side+'Error']=e.message}}return row});const summary=Object.fromEntries(Object.keys(targets).map(side=>[side,{passed:results.filter(r=>r[side]==='PASS').length,total:results.length}]));console.log(JSON.stringify({scope:'Actual scheduler source in isolated VM; native, Timer-polyfill, missing, frozen and uncancellable rAF; controlled clocks, no device/GPU',files:targets,summary,results},null,2));if(results.some(r=>r.generated!=='PASS'))process.exitCode=1;
}catch(e){console.error(e.message);process.exitCode=e.code==='ADAPTER_UNSUPPORTED'?2:1}
