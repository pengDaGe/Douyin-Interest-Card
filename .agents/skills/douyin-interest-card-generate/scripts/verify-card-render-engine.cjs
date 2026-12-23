#!/usr/bin/env node
// Adapter for createCard(RenderEngine[], Services); executes the actual module with controlled engines and services.
// TypeScript must be resolvable; this is source-level lifecycle verification, not a real host test.
const fs=require('fs'),vm=require('vm'),path=require('path');
const usage='Usage: node verify-card-render-engine.cjs /absolute/engine-card.ts\nAdapter: exports.createCard(engines, services); imports require explicit mocks; TypeScript must be resolvable.';
if(process.argv.includes('--help')){console.log(usage);process.exit(0)}
if(!process.argv[2]){console.error(usage);process.exit(2)}
function adapterError(message){return Object.assign(new Error('[ADAPTER_UNSUPPORTED] '+message+'; extend the mock/adapter for this source shape. This is not a lifecycle behavior failure.'),{code:'ADAPTER_UNSUPPORTED'})}
const sourceFile=path.resolve(process.argv[2]);
const checks={},details={},extraScheduling=[];
let code;
function forbidden(name){return ()=>{extraScheduling.push(name);throw Error('extra scheduling operation: '+name)}}
function setup(states=[true,true,false]){
 const logs=[],timers=new Map();let timerId=0,heartbeats=0,scoreResolve;
 const exp={};vm.runInNewContext(code,{exports:exp,require(n){throw adapterError('Import '+n+' is not mocked')},console:{log:(...x)=>logs.push(x),warn:(...x)=>logs.push(x),info:(...x)=>logs.push(x)},setInterval:f=>{timers.set(++timerId,f);return timerId},clearInterval:id=>timers.delete(id),requestAnimationFrame:forbidden('requestAnimationFrame'),cancelAnimationFrame:forbidden('cancelAnimationFrame'),setTimeout:forbidden('setTimeout'),clearTimeout:forbidden('clearTimeout')},{timeout:1000});
 if(typeof exp.createCard!=='function')throw adapterError('Expected named export createCard(engines, services)');
 const engines=states.map(running=>({running,destroyed:false,pauses:0,resumes:0,frames:0,isRunning(){return this.running},pause(){this.pauses++;this.running=false},resume(){this.resumes++;this.running=true},destroy(){this.destroyed=true;this.running=false}}));
 const c=exp.createCard(engines,{reportHeartbeat(){heartbeats++},loadScore:()=>new Promise(r=>scoreResolve=r)});
 const missing=['onShow','onHide','pauseByUser','resumeByUser','dispose','getScore'].filter(n=>typeof c?.[n]!=='function');
 if(missing.length)throw adapterError('createCard result is missing methods: '+missing.join(', '));
 if(typeof scoreResolve!=='function')throw adapterError('Expected createCard to call services.loadScore during setup');
 return {c,engines,logs,timers,resolve:scoreResolve,heartbeats:()=>heartbeats,frame(){engines.forEach(e=>{if(e.running)e.frames++})},heartbeat(){timers.forEach(f=>f())}};
}
(async()=>{
 let source;try{source=fs.readFileSync(sourceFile,'utf8')}catch(e){throw adapterError('Cannot read '+sourceFile+' ('+e.code+')')}
 const ts=require('typescript');code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
 const a=setup();a.frame();a.c.onShow();checks.firstShowNoNewStarts=a.engines.every(e=>e.resumes===0);
 a.c.onHide();a.c.onHide();const pausedCounts=a.engines.map(e=>e.pauses);a.frame();checks.allActivePaused=a.engines.every(e=>!e.running)&&JSON.stringify(pausedCounts)==='[1,1,0]';
 a.heartbeat();a.resolve(42);await Promise.resolve();checks.nonRenderTasksPreserved=a.heartbeats()===1&&a.c.getScore()===42&&a.timers.size===1;
 a.c.onShow();a.c.onShow();checks.onlyOwnedResume=JSON.stringify(a.engines.map(e=>e.resumes))==='[1,1,0]';
 for(let i=0;i<3;i++){a.c.onHide();a.c.onHide();a.c.onShow();a.c.onShow()};checks.repeatTransitionsIdempotent=JSON.stringify(a.engines.map(e=>[e.pauses,e.resumes]))==='[[4,4],[4,4],[0,0]]';
 checks.lifecycleLogs=a.logs.some(x=>String(x).includes('onHide'))&&a.logs.some(x=>String(x).includes('onShow'));
 const b=setup();b.c.pauseByUser(b.engines[0]);b.c.onHide();b.c.onShow();checks.userPausedPreserved=!b.engines[0].running&&b.engines[0].resumes===0;
 const c=setup();c.c.onHide();c.c.pauseByUser(c.engines[0]);c.c.onShow();checks.pauseDuringHiddenPreserved=!c.engines[0].running&&c.engines[1].running;
 const d=setup();d.c.onHide();d.c.dispose();d.c.onShow();checks.disposedNotResumed=d.engines.every(e=>!e.running)&&d.timers.size===0;
 const e=setup();e.c.onHide();e.c.resumeByUser(e.engines[0]);checks.userResumeWhileHiddenDeferred=!e.engines[0].running&&e.engines[0].resumes===0;e.c.onShow();checks.deferredUserResumeRunsOnce=e.engines[0].running&&e.engines[0].resumes===1;
 const f=setup();f.c.dispose();f.c.resumeByUser(f.engines[0]);checks.userResumeAfterDisposeIgnored=!f.engines[0].running&&f.engines[0].resumes===0;
 const g=setup();g.c.pauseByUser(g.engines[0]);g.c.onHide();g.c.resumeByUser(g.engines[0]);checks.previouslyUserPausedResumeDeferred=!g.engines[0].running&&g.engines[0].resumes===0;g.c.onShow();g.c.onShow();checks.previouslyUserPausedResumeRestored=g.engines[0].running&&g.engines[0].resumes===1;
 checks.noExtraScheduling=extraScheduling.length===0;
 details.extraScheduling=extraScheduling;details.logs=a.logs;details.engines=a.engines.map(({running,pauses,resumes})=>({running,pauses,resumes}));
 const result={source:sourceFile,method:'Actual platform generated module; controlled native engine and non-render services',checks,details};console.log(JSON.stringify(result,null,2));if(Object.values(checks).some(x=>!x))process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=e.code==='ADAPTER_UNSUPPORTED'?2:1});
