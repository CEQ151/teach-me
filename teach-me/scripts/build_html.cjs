#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),vendor=path.join(root,'assets','katex');
const katex=require(path.join(vendor,'katex.min.js'));
const marker='/* KNOWLEDGE_MAP_MATH_CSS */';
function decode(value){return value.replace(/&(?:amp|quot|lt|gt|apos|#\d+|#x[0-9a-f]+);/gi,entity=>{
 const names={'&amp;':'&','&quot;':'"','&lt;':'<','&gt;':'>','&apos;':"'"};
 if(entity.toLowerCase().startsWith('&#'))return String.fromCodePoint(parseInt(entity.slice(2,-1).replace(/^x/i,''),/^&#x/i.test(entity)?16:10));
 return names[entity.toLowerCase()];
});}
function mathCss(){return fs.readFileSync(path.join(vendor,'katex.min.css'),'utf8').replace(/src:([^;}]+)/g,(_,sources)=>{
 const match=sources.match(/url\(([^)]+\.woff2)\)\s*format\("woff2"\)/);
 if(!match)throw Error('Bundled font has no WOFF2 source');
 const filename=match[1].replace(/["']/g,'');
 return `src:url(data:font/woff2;base64,${fs.readFileSync(path.join(vendor,filename)).toString('base64')}) format("woff2")`;
});}
function build(input,output){
 if(path.resolve(input)===path.resolve(output))throw Error('Use different input and output paths');
 let html=fs.readFileSync(input,'utf8'),count=0;
 if(html.split(marker).length!==2)throw Error('Expected exactly one math CSS marker');
 html=html.replace(/<(span|div) class="math( display)?" data-tex="([^"]*)"><\/\1>/g,(_,tag,display,value)=>{
  const tex=decode(value);if(!tex.trim())throw Error('Empty formula');count++;
  return `<${tag} class="math${display||''}">${katex.renderToString(tex,{displayMode:!!display,throwOnError:true,strict:'error',output:'htmlAndMathml',trust:false})}</${tag}>`;
 });
 if(/\bdata-tex\s*=/.test(html))throw Error('Unprocessed formula: use the documented placeholder syntax');
 html=html.replace(marker,count?mathCss():'');
 if(count){const license=fs.readFileSync(path.join(vendor,'LICENSE'),'utf8').replace(/-->/g,'-- >');html='<!-- KaTeX 0.16.22; mathematical typesetting license:\n'+license+'\n-->\n'+html;}
 fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});
 const temp=path.resolve(output)+'.tmp-'+process.pid;
 try{fs.writeFileSync(temp,html);fs.renameSync(temp,output);}finally{if(fs.existsSync(temp))fs.unlinkSync(temp);}
 return{output:path.resolve(output),formulas:count,bytes:Buffer.byteLength(html),mathResourcesEmbedded:count>0};
}
function selfTest(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'knowledge-map-test-'));
 try{
  const output=path.join(dir,'map.html'),result=build(path.join(root,'assets','map-shell.html'),output),html=fs.readFileSync(output,'utf8');
  assert(result.formulas>0);assert(!html.includes('data-tex='));assert(html.includes('data:font/woff2;base64,'));assert(html.includes('<math'));
  const draft=path.join(dir,'test.html');
  fs.writeFileSync(draft,`<style>${marker}</style><div class="math display" data-tex="\\begin{pmatrix}1&amp;2\\\\3&amp;4\\end{pmatrix}"></div>`);
  assert.equal(build(draft,output).formulas,1);
  fs.writeFileSync(output,'preserve this');
  fs.writeFileSync(draft,`<style>${marker}</style><span class="math" data-tex="\\notARealCommand"></span>`);
  assert.throws(()=>build(draft,output));assert.equal(fs.readFileSync(output,'utf8'),'preserve this');
  fs.writeFileSync(draft,`<style>${marker}</style><p>No formulas.</p>`);
  assert.equal(build(draft,output).mathResourcesEmbedded,false);
  console.log('Self-test passed: example rendering, matrix escaping, parse failure preserves output, and math-free output.');
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
try{
 const args=process.argv.slice(2);
 if(args.length===1&&args[0]==='--self-test')selfTest();
 else if(args.length===2)console.log(JSON.stringify(build(args[0],args[1])));
 else throw Error('Usage: node build_html.cjs <draft.html> <final.html> | --self-test');
}catch(error){console.error('Build failed: '+error.message);process.exitCode=1;}
