const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
module.exports = ({reaction,info,message,reply,file,line,index,total,pasted,image,source,compact}) => {
  const nonce = require('crypto').randomBytes(18).toString('hex');
  const button = (id,label,title=label) => `<button id="${id}" title="${title}" aria-label="${title}">${label}</button>`;
  const status = pasted?'Pasted error':info?`Error ${index+1} of ${total}`:file?'No errors':'Ready';
  const {caption,mood}=reaction;
  return `<!doctype html><html lang="en"><head>
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${source}; style-src 'unsafe-inline'; script-src 'nonce-${nonce}'">
  <style>
  *{box-sizing:border-box}
  body{margin:0;padding:12px 14px 20px;line-height:1.5;overflow-wrap:anywhere;--accent:${({progress:'#91e5ce',victory:'#ffe194',boss:'#ff859a',combo:'#ffc38b',error:'#ffafb9',clear:'#91e5ce'})[mood]||'#c6b5ff'};--rule:var(--vscode-widget-border,#8884)}
  nav,footer,header{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
  nav{margin-bottom:10px}
  strong{font-size:12px;margin-right:auto}
  strong:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px;background:var(--accent);box-shadow:0 0 0 1px #8885}
  header{background:#211e30;color:#fff;border-radius:12px;overflow:hidden;gap:0}
  img{width:100%;aspect-ratio:1.42;max-height:240px;object-fit:cover;object-position:50% ${info?.matched?'56%':'30%'}}
  img.portrait{object-position:50% 20%} img.wide{aspect-ratio:auto;object-fit:contain}
  img.custom{object-fit:contain;aspect-ratio:auto}
  img.clear{aspect-ratio:828/835;max-height:none}
  header div{padding:9px 12px;width:100%;font-weight:600}
  header span{color:var(--accent);margin-right:6px}
  header.compact{flex-wrap:nowrap}
  .compact img{width:58px;height:58px;border-radius:9px;margin:6px}
  .compact div{padding-left:4px}
  h2{font-size:18px;line-height:1.25;margin:15px 0 6px}
  p{margin:0 0 12px}
  section{border-left:3px solid var(--accent);padding:1px 0 1px 10px;margin:13px 0}
  small{display:block;font-weight:700;text-transform:uppercase;letter-spacing:1px;font-size:10px;margin-bottom:4px}
  pre{font:12px/1.55 var(--vscode-editor-font-family,monospace);white-space:pre-wrap;background:var(--vscode-textCodeBlock-background,#8882);padding:10px;border-radius:6px;margin:8px 0}
  button{font:inherit;font-size:12px;font-weight:500;border:1px solid var(--rule);border-radius:6px;background:transparent;color:inherit;padding:5px 9px;cursor:pointer}
  button:hover,summary:hover{background:var(--vscode-toolbar-hoverBackground,#8882)}
  button:focus-visible,summary:focus-visible{outline:1px solid var(--vscode-focusBorder,#baaaff)}
  #jump,#live,#paste:only-child{background:var(--accent);color:#241e30;border-color:transparent;font-weight:600}
  nav button{padding:2px 7px}
  summary{cursor:pointer;padding:6px 0}
  details{border-top:1px solid var(--rule);padding-top:4px;margin-top:12px}
  footer{margin-top:12px}
  .tools{display:flex;justify-content:space-between;margin-top:5px}.tools button{font-size:11px;border:0;color:var(--vscode-descriptionForeground);padding:3px 5px}
  .file{font-size:12px;color:var(--vscode-descriptionForeground);margin-top:12px}
  @media(max-height:370px){header:not(.compact) img{max-height:130px}header:not(.compact) img.clear{object-fit:contain}}
  </style></head><body>
  <nav><strong>${status}</strong>${!pasted&&total>1?button('prev','←','Previous error')+button('next','→','Next error'):''}${button('size',compact?'Expand':'Shrink',compact?'Expand image':'Shrink image')}</nav>
  <header class="${compact?'compact':''}"><img class="${reaction.custom?'custom':['clear.png','ara.png'].includes(reaction.image)?'clear':['waiting.png','proud.png'].includes(reaction.image)?'portrait':['impact.png','chainsaw.png','glowing.png'].includes(reaction.image)?'wide':''}" src="${esc(image)}" alt=""><div><span>✦</span>${caption}</div></header>
  <div class="tools">${button('shuffle','↻ Remix','Shuffle reaction')}${button('images','Manage images')}</div>
  ${!pasted&&file?`<div class="file">${esc(file)}${line?' · Line '+line:''}</div>`:''}
  ${info?`<h2>${esc(info.title)}</h2><p>${esc(info.reason)}</p>
  <section><small>Try this</small>${esc(info.fix)}</section>
  ${info.example?`<pre>${esc(info.example)}</pre>`:''}
  <details ${info.matched?'':'open'}><summary>Original error</summary><pre>${esc(message)}</pre></details>`:
  `<h2>${file?'All clear for now':'Let’s debug together'}</h2><p>${file?'VS Code reports no errors in this file.':'Open a file or paste an error from your terminal.'}</p>`}
  <footer>${info?(pasted?button('live','Back to editor'):button('jump','Go to line '+line))+button('ask','Ask AI'):''}${button('paste','Paste error')}</footer>
  ${info&&reply?.message===message?'<h2>AI suggestion</h2><pre>'+esc(reply.text)+'</pre>':''}
  <script nonce="${nonce}">const api=acquireVsCodeApi();document.querySelectorAll('button').forEach(b=>b.onclick=()=>api.postMessage(b.id));</script></body></html>`;
};
