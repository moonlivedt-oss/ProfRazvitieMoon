// ════════════════════════════════════════════════════
// FILE SYSTEM
// ════════════════════════════════════════════════════
let fileIdCounter=1;
function newId(){return fileIdCounter++;}
function createFolder(parentId){const name=prompt('Имя папки:');if(!name)return;const folder={id:newId(),type:'folder',name,children:[]};addToTree(state.files,folder,parentId);renderFileTree();saveState();updateCounters();checkAch('folders3',()=>countFolders(state.files)>=3);}
function createFile(parentId){const name=prompt('Имя файла:')||'новый.код';const file={id:newId(),type:'file',name,content:''};addToTree(state.files,file,parentId);renderFileTree();saveState();updateCounters();setActiveFile(file.id);}
function addToTree(tree,item,parentId){if(!parentId){tree.push(item);return;}for(const n of tree){if(n.id===parentId){n.children=n.children||[];n.children.push(item);return;}if(n.children)addToTree(n.children,item,parentId);}}
function deleteNode(id){if(!confirm('Удалить?'))return;removeFromTree(state.files,id);if(state.activeFileId===id){state.activeFileId=null;document.getElementById('code-editor').value='';document.getElementById('current-file-label').textContent='';}renderFileTree();saveState();updateCounters();}
function removeFromTree(tree,id){for(let i=0;i<tree.length;i++){if(tree[i].id===id){tree.splice(i,1);return true;}if(tree[i].children&&removeFromTree(tree[i].children,id))return true;}return false;}
function renameNode(id,newName){findNode(state.files,id,n=>n.name=newName);renderFileTree();saveState();}
function findNode(tree,id,cb){for(const n of tree){if(n.id===id){cb(n);return true;}if(n.children&&findNode(n.children,id,cb))return true;}}
function setActiveFile(id){const file=getFile(id);if(!file||file.type!=='file')return;state.activeFileId=id;document.getElementById('code-editor').value=file.content||'';updateLineNumbers();renderFileTree();}
function getFile(id){let found=null;findNode(state.files,id,n=>found=n);return found;}
function renderFileTree(){const tree=document.getElementById('file-tree');if(tree)tree.innerHTML=renderNodes(state.files,0);}
function renderNodes(nodes,depth){return nodes.map(n=>{const indent=depth*14;if(n.type==='folder'){return`<div class="tree-item" style="padding-left:${8+indent}px" onclick="toggleFolder(${n.id})"><span class="icon">📁</span><span class="name" ondblclick="event.stopPropagation();startRename(${n.id},this)">${n.name}</span><div class="actions"><button onclick="event.stopPropagation();createFile(${n.id})">📄</button><button onclick="event.stopPropagation();deleteNode(${n.id})">✕</button></div></div><div id="fc-${n.id}" class="folder-children">${renderNodes(n.children||[],depth+1)}</div>`;}else{const active=n.id===state.activeFileId?' active':'';return`<div class="tree-item${active}" style="padding-left:${8+indent}px" onclick="setActiveFile(${n.id})"><span class="icon">📄</span><span class="name" ondblclick="event.stopPropagation();startRename(${n.id},this)">${n.name}</span><div class="actions"><button onclick="event.stopPropagation();deleteNode(${n.id})">✕</button></div></div>`;}}).join('');}
function toggleFolder(id){const fc=document.getElementById('fc-'+id);if(fc)fc.style.display=fc.style.display==='none'?'':'none';}
function startRename(id,el){const input=document.createElement('input');input.className='inline-input';input.value=el.textContent;el.replaceWith(input);input.focus();input.select();input.addEventListener('blur',()=>renameNode(id,input.value));input.addEventListener('keydown',e=>{if(e.key==='Enter')input.blur();if(e.key==='Escape')renderFileTree();});}
function countFolders(tree){let c=0;for(const n of tree){if(n.type==='folder'){c++;if(n.children)c+=countFolders(n.children);}}return c;}
function countFiles(tree){let c=0;for(const n of tree){if(n.type==='file')c++;if(n.children)c+=countFiles(n.children);}return c;}
function countLines(tree){let c=0;for(const n of tree){if(n.type==='file')c+=(n.content||'').split('\n').filter(l=>l.trim()).length;if(n.children)c+=countLines(n.children);}return c;}
function updateCounters(){/* file panel removed - counters no longer needed */}

const editor=document.getElementById('code-editor');
let saveTimer;
editor.addEventListener('input',()=>{
  updateLineNumbers(); updateHighlight();
  clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>{if(state.activeFileId){const f=getFile(state.activeFileId);if(f){f.content=editor.value;saveState();}}showContextHint(editor.value);if(editor.value.trim())checkAch('first_steps',()=>true);},800);
});
editor.addEventListener('scroll',()=>{
  const hl=document.getElementById('highlight-layer');
  if(hl){hl.scrollTop=editor.scrollTop;hl.scrollLeft=editor.scrollLeft;}
});

function updateLineNumbers(){
  const lines=editor.value.split('\n').length;
  document.getElementById('line-numbers').textContent=Array.from({length:lines},(_,i)=>i+1).join('\n');
}

