const {moods}=require('./reactions');
const {randomUUID}=require('crypto');
module.exports=function library(v,context){
  const root=v.Uri.joinPath(context.globalStorageUri,'reactions');
  const read=()=>context.globalState.get('images',{});
  async function manage(){
    const choice=await v.window.showQuickPick(Object.entries(moods).map(([id,[label]])=>({
      id,label,description:read()[id]?.length?read()[id].length+' custom':'Built-in'
    })),{title:'Bug Sensei • Choose a reaction'});
    if(!choice)return;
    const {id}=choice;
    const action=await v.window.showQuickPick(read()[id]?.length?['Add images','Restore built-in']:['Add images'],{title:choice.label});
    if(!action)return;
    if(action==='Restore built-in'){
      const images=read(),old=images[id]||[];
      await context.globalState.update('images',{...images,[id]:[]});
      for(const name of old)await v.workspace.fs.delete(v.Uri.joinPath(root,name)).catch(()=>{});
      return;
    }
    const files=await v.window.showOpenDialog({canSelectMany:true,filters:{Images:['png','jpg','jpeg','gif','webp']},openLabel:'Add to '+choice.label});
    if(!files?.length)return;
    await v.workspace.fs.createDirectory(root);
    for(const file of files){
      const ext=file.path.match(/\.(png|jpe?g|gif|webp)$/i)?.[0];
      if(!ext || (await v.workspace.fs.stat(file)).size>10*1024*1024){
        v.window.showWarningMessage('Skipped an unsupported image or file larger than 10 MB.');
        continue;
      }
      const name=randomUUID()+ext;
      await v.workspace.fs.writeFile(v.Uri.joinPath(root,name),await v.workspace.fs.readFile(file));
      const images=read();
      await context.globalState.update('images',{...images,[id]:[...(images[id]||[]),name]});
    }
  }
  return {root,read,manage};
};
