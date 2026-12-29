/* Module worker: audio never leaves this worker/device. All assets use this app's origin. */
import {pipeline,env} from './speech/transformers.min.js';
env.allowRemoteModels=false;
env.allowLocalModels=true;
env.localModelPath=new URL('./models/',import.meta.url).href;
env.backends.onnx.wasm.wasmPaths=new URL('./speech/',import.meta.url).href;
env.backends.onnx.wasm.numThreads=1;
env.useBrowserCache=false;env.useFSCache=false;env.useCustomCache=true;
let parts=null,engine=null;
env.customCache={
  async match(request){
    const u=new URL(typeof request==='string'?request:request.url,env.localModelPath);
    if(u.origin!==location.origin)return undefined;
    if(!parts){const r=await fetch(new URL('./models/parts.json',import.meta.url));if(!r.ok)throw Error('Faltan archivos del motor local');parts=await r.json();}
    const key=Object.keys(parts).find(k=>u.pathname.endsWith('/'+k));
    if(!key)return undefined;
    const chunks=[];for(const name of parts[key]){const r=await fetch(new URL(name,u));if(!r.ok)throw Error('Falta una parte del modelo local');chunks.push(await r.arrayBuffer());}
    return new Response(new Blob(chunks),{status:200,headers:{'Content-Type':'application/octet-stream'}});
  }, async put(){}
};
async function ready(){
  if(!engine)engine=await pipeline('automatic-speech-recognition','whisper-tiny',{quantized:true,local_files_only:true,progress_callback:p=>{if(p.status==='progress')postMessage({type:'progress',text:'Preparando motor local: '+Math.round(p.progress||0)+' %'});}});
  return engine;
}
onmessage=async({data})=>{
  try{
    const asr=await ready();
    if(data.type==='prepare'){postMessage({type:'ready'});return;}
    const result=await asr(data.audio,{language:'spanish',task:'transcribe',chunk_length_s:25,stride_length_s:4,return_timestamps:false});
    postMessage({type:'result',text:result.text||''});
  }catch(error){engine=null;postMessage({type:'error',message:'No se pudo transcribir en este dispositivo. Conserva el audio e inténtalo con un fragmento más corto o pega una transcripción. '+String(error.message||'').slice(0,140)});}
};
