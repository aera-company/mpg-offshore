// Medição no Chrome headless via DevTools Protocol (sem instalar nada).
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
const [url, w, h, mobile] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5] === "mobile"];
const dir = mkdtempSync(tmpdir() + "/mpg-chrome-");
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--remote-debugging-port=9333", `--user-data-dir=${dir}`, "--use-angle=metal", "--no-first-run", `--window-size=${w},${h}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 40; i++) { try { const l = await (await fetch("http://127.0.0.1:9333/json")).json(); target = l.find((t) => t.type === "page"); if (target) break; } catch {} await sleep(250); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result); pending.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Page.enable"); await send("Network.enable");
await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
// 4G lento: 1,6 Mbps de descida, 750 kbps de subida, 150 ms de latência; CPU 4x mais lenta
await send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
await send("Emulation.setCPUThrottlingRate", { rate: 4 });
await send("Page.addScriptToEvaluateOnNewDocument", { source: `window.__m={lcp:null,cls:0,lt:0};new PerformanceObserver(l=>{const e=l.getEntries().pop();window.__m.lcp={t:Math.round(e.startTime),el:(e.element?e.element.tagName+'.'+String(e.element.className).slice(0,24):''),url:(e.url||'').split('/').pop(),size:e.size}}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__m.cls+=e.value}).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())window.__m.lt+=Math.max(0,e.duration-50)}).observe({type:'longtask',buffered:true});` });
await send("Page.navigate", { url });
await sleep(14000);
const ev = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
const m = await ev(`(()=>{const res=performance.getEntriesByType('resource');const by={};for(const e of res){const k=/\\.(avif|webp|png|jpg)/.test(e.name)?'img':/\\.js/.test(e.name)?'js':/\\.css/.test(e.name)?'css':/woff/.test(e.name)?'font':'other';by[k]=(by[k]||0)+(e.transferSize||0)};const nav=performance.getEntriesByType('navigation')[0];return {lcp:window.__m.lcp,cls:+window.__m.cls.toFixed(4),tbtMs:Math.round(window.__m.lt),fcp:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0),kB:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,Math.round(v/1024)])),htmlKB:Math.round(nav.transferSize/1024),requests:res.length}})()`);
// fluidez do scroll pela hero, sem limite de rede e com CPU normal
await send("Emulation.setCPUThrottlingRate", { rate: 1 });
const fps = await ev(`(async()=>{const t=document.querySelector('#top');const total=t.offsetHeight-innerHeight;let f=[];let last=performance.now();let run=true;const tick=n=>{f.push(n-last);last=n;if(run)requestAnimationFrame(tick)};requestAnimationFrame(tick);const t0=performance.now();await new Promise(res=>{const step=()=>{const p=(performance.now()-t0)/6000;window.scrollTo(0,total*Math.min(1,p));if(p<1)requestAnimationFrame(step);else res()};step()});run=false;f=f.slice(3).sort((a,b)=>a-b);return {frames:f.length,avgFps:Math.round(1000/(f.reduce((a,b)=>a+b,0)/f.length)),p95ms:Math.round(f[Math.floor(f.length*.95)]),maxMs:Math.round(f[f.length-1]),over34ms:f.filter(x=>x>34).length}})()`);
console.log(JSON.stringify({ viewport: `${w}x${h}${mobile ? " mobile" : ""}`, ...m, heroScroll: fps }, null, 1));
ws.close(); chrome.kill();
