const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('docs/app.mjs','utf8');
const nodes=new Map();
function el(){return {textContent:'',hidden:false,disabled:false,children:[],classes:new Map(),classList:{toggle(){}},replaceChildren(){this.children=[]},append(x){this.children.push(x)},setAttribute(k,v){this[k]=v},addEventListener(k,f){this[k]=f},replaceWith(other){this.replacement=other}}}
const $=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)};
const buttons=[el(),el(),el(),el()];const ctx={document:{createElement:el},$,accountStatus:$('account-progress-status'),accountButtons:buttons,progressDialog:{querySelector:()=>$('close')},inEnglish:()=>ctx.english,english:false,account:null,accountNotice:null};
vm.createContext(ctx);
vm.runInContext(source.slice(source.indexOf('function paintAccount(){'),source.indexOf('async function openCloud(){')).replace("$('progress-transfer').addEventListener('click',paintAccount);",''),ctx);
vm.runInContext('paintAccount()',ctx);assert.equal($('progress-transfer').textContent,'登录 / 同步');
ctx.account={displayName:'张三'};vm.runInContext('paintAccount()',ctx);assert.equal($('progress-transfer').children[0].textContent,'张');
ctx.account={};vm.runInContext('paintAccount()',ctx);assert.equal($('progress-transfer').children[0].textContent,'♛');
ctx.account={photoURL:'https://example.invalid/photo',displayName:'Zyt'};vm.runInContext('paintAccount()',ctx);const img=$('progress-transfer').children[0];img.error();assert.equal(img.replacement.textContent,'Z');
(async()=>{
 ctx.english=true;
 await vm.runInContext("transferWithAccount(async()=>{throw {code:'permission-denied'}})",ctx);
 assert.equal(ctx.accountStatus.textContent,'Cloud sync access is not enabled yet.');assert.ok(buttons.every(b=>!b.disabled));
 ctx.english=false;vm.runInContext('paintAccount()',ctx);assert.equal(ctx.accountStatus.textContent,'云端同步权限尚未启用。');assert.equal($('close').textContent,'关闭');
 await vm.runInContext("transferWithAccount(async()=>{throw new Error('offline')})",ctx);assert.equal(ctx.accountStatus.textContent,'无法完成操作，请重试。');assert.ok(buttons.every(b=>!b.disabled));
 console.log('Account UI states passed: signed out, Unicode initial, no profile, broken image, permissions/network failure, retry availability, bilingual status');
})().catch(e=>{console.error(e);process.exitCode=1});
