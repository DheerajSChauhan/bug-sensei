const test=require('node:test'), assert=require('node:assert/strict'), explain=require('./explain');
for(const [msg,title] of [
["Cannot read properties of undefined (reading 'map')","Missing value"],
["TypeError: foo is not a function","This value can't be called"],
["NameError: name 'x' is not defined","Unknown name"],
["Cannot find module 'react'","Missing module"],
["Type 'string' is not assignable to type 'number'","Types don't match"],
["Property 'id' does not exist on type 'User'","Unknown property"],
["IndentationError: unexpected indent","Indentation problem"],
["IndexError: list index out of range","Index outside the sequence"],
["ZeroDivisionError: division by zero","Zero divisor"],
["Unterminated string literal","Unclosed text"],
["SyntaxError: unexpected token )","Syntax problem"],
["<script>","Unrecognized error"]])test(msg,()=>assert.equal(explain(msg).title,title));
test('sidebar reacts to live diagnostics and remembers compact mode',async()=>{
  const Module=require('node:module'),load=Module._load;
  let provider,click,refresh,stored,diagnostics=[];
  const webview={asWebviewUri:x=>x,cspSource:'https://local.invalid',onDidReceiveMessage:f=>click=f};
  const mock={Uri:{joinPath:(...p)=>p.join('/')},window:{registerWebviewViewProvider:(id,p)=>provider=p,onDidChangeActiveTextEditor(){},activeTextEditor:{document:{fileName:'demo.ts',uri:'demo'}}},languages:{onDidChangeDiagnostics:f=>refresh=()=>f({uris:['demo']}),getDiagnostics:()=>diagnostics},DiagnosticSeverity:{Error:0},commands:{registerCommand(){}}};
  Module._load=function(id,...args){return id==='vscode'?mock:load.call(this,id,...args)};
  try{require('./extension').activate({extensionUri:'ext',subscriptions:[],globalState:{get:()=>false,update:(k,v)=>stored=v}})}finally{Module._load=load}
  provider.resolveWebviewView({webview,onDidDispose(){}});
  assert.match(webview.html,/media\/(?:clear|proud)\.png/);
  diagnostics=['Cannot find name x','<script>foo'].map((message,line)=>({message,severity:0,range:{start:{line,compareTo:b=>line-b.line}}}));
  refresh();
  assert.match(webview.html,/media\/(?:error|impact|waiting)\.png/);
  await click('next');
  assert.match(webview.html,/media\/(?:unknown|shocked|glowing)\.png/);
  assert.match(webview.html,/&lt;script&gt;foo/);
  await click('prev');
  assert.match(webview.html,/Go to line 1/);
  await click('size');
  assert.equal(stored,true);
  assert.match(webview.html,/header class="compact"/);
});
const {createReactions,moods}=require('./reactions');
test('escalation, progress, victory and stable redraws',()=>{
  const react=createReactions();
  const run=count=>react({uri:'file',count,matched:true});
  assert.equal(react({count:0}).mood,'idle');
  assert.equal(run(0).mood,'clear');
  assert.equal(run(1).mood,'error');
  assert.equal(run(3).mood,'combo');
  assert.equal(run(6).mood,'boss');
  assert.equal(run(2).mood,'progress');
  const victory=run(0);
  assert.equal(victory.mood,'victory');
  assert.strictEqual(run(0),victory);
});
test('switching files and pasting cannot earn a victory',()=>{
  const react=createReactions();
  react({uri:'a',count:4});
  assert.equal(react({uri:'b',count:0}).mood,'clear');
  assert.equal(react({uri:'b',count:1,pasted:true}).mood,'unknown');
  assert.equal(react({uri:'b',count:0}).mood,'clear');
});
test('remix avoids repeating captions and custom art',()=>{
  const react=createReactions(()=>0);
  const state={uri:'a',count:1,matched:true,custom:{error:['a.gif','b.png']}};
  const first=react(state),next=react({...state,shuffle:true});
  assert.notEqual(first.caption,next.caption);
  assert.notEqual(first.image,next.image);
  assert.ok(moods.error[1].includes(react({...state,custom:{}}).image));
});
test('image management copies files locally and restores defaults',async()=>{
  let data={},action='Add images';
  const files=new Set();
  const v={Uri:{joinPath:(...p)=>p.join('/')},window:{showQuickPick:async a=>typeof a[0]==='string'?action:a.find(x=>x.id==='boss'),showOpenDialog:async()=>[{path:'art.gif'}]},workspace:{fs:{createDirectory(){},stat:()=>({size:100}),readFile:()=>Buffer.from('GIF89a'),writeFile:path=>files.add(path),delete:async path=>files.delete(path)}}};
  const lib=require('./library')(v,{globalStorageUri:'root',globalState:{get:()=>data,update:(_,d)=>data=d}});
  await lib.manage();
  assert.match(data.boss[0],/\.gif$/);
  assert.ok(files.has(lib.root+'/'+data.boss[0]));
  action='Restore built-in';
  await lib.manage();
  assert.equal(files.size,0);
  assert.deepEqual(data.boss,[]);
});
test('every mood cycles through all of its art and the 16 bundled files are reachable',()=>{
  const fs=require('node:fs'),seen=new Set();
  for(const [id,[,images]] of Object.entries(moods)){
    const react=createReactions();
    const state={uri:id==='idle'?null:'demo',matched:id!=='unknown',count:({error:1,unknown:1,combo:4,boss:7,progress:2})[id]||0};
    if(id==='progress'||id==='victory')react({...state,count:5});
    const cycle=new Set();
    for(let i=0;i<images.length;i++){
      const r=react({...state,shuffle:i>0});
      assert.equal(r.mood,id);
      cycle.add(r.image);
      seen.add(r.image);
    }
    assert.deepEqual(cycle,new Set(images));
  }
  assert.equal(seen.size,16);
  assert.deepEqual(seen,new Set(fs.readdirSync(__dirname+'/media')));
});

for(const [language,message,title] of require('./examples.json')) test(language+' '+message,()=>assert.equal(explain(message).title,title));
