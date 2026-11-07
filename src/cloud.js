export class CloudSession {
 account=null;revision=0;pendingWorld=null;queue=Promise.resolve();epoch=0;status='local';
 onPayload=()=>{};onStatus=()=>{};onExpired=()=>{};
 setStatus(value){this.status=value;this.onStatus(value);}
 async request(path,method='GET',body){
  const response=await fetch('/api'+path,{method,credentials:'same-origin',headers:{'Content-Type':'application/json','X-School-Client':'1'},...(body?{body:JSON.stringify(body)}:{})});
  const data=await response.json().catch(()=>({message:'Máy chủ chưa sẵn sàng.'}));
  if(!response.ok){const error=Object.assign(new Error(data.message||'Không kết nối được máy chủ.'),{status:response.status,latest:data.latest});throw error;}
  return data;
 }
 activate(data){this.epoch++;this.pendingWorld=null;this.account=data.player;this.revision=data.revision;this.setStatus('saved');this.onPayload(data,true);}
 async auth(mode,body){const data=await this.request('/auth/'+mode,'POST',body);this.activate(data);return data;}
 async restore(){try{const data=await this.request('/auth/me');this.activate(data);return true;}catch(error){if(error.status!==401)this.setStatus('offline');return false;}}
 enqueue(operation){const epoch=this.epoch;const result=this.queue.catch(()=>{}).then(async()=>{if(epoch!==this.epoch||!this.account)throw new Error('Phiên chơi đã thay đổi.');return operation();});this.queue=result;return result;}
 async mutate(path,body={},method='POST'){
  return this.enqueue(async()=>{this.setStatus('saving');try{const data=await this.request(path,method,{...body,revision:this.revision});this.revision=data.revision;this.account=data.player;this.onPayload(data,false);this.setStatus(this.pendingWorld?'saving':'saved');return data;}
   catch(error){if(error.latest){this.pendingWorld=null;this.epoch++;this.revision=error.latest.revision;this.onPayload(error.latest,true);this.setStatus('saved');}else if(error.status===401){this.account=null;this.pendingWorld=null;this.epoch++;this.onExpired();this.setStatus('expired');}else this.setStatus('offline');throw error;}
  });
 }
 setWorld(world,color){if(!this.account)return;this.pendingWorld={world,color};this.setStatus('saving');}
 async flush(){if(!this.account)return;await this.queue.catch(()=>{});if(!this.pendingWorld)return;const pending=this.pendingWorld;this.pendingWorld=null;try{await this.mutate('/state',pending,'PUT');}catch(error){if(!error.latest&&this.account&&!this.pendingWorld)this.pendingWorld=pending;throw error;}}
 async refresh(){await this.flush();return this.enqueue(async()=>{const data=await this.request('/auth/me');if(data.revision!==this.revision){this.revision=data.revision;this.onPayload(data,true);}this.setStatus('saved');});}
 flushOnExit(world,color){if(!this.account)return;void fetch('/api/state',{method:'PUT',credentials:'same-origin',keepalive:true,headers:{'Content-Type':'application/json','X-School-Client':'1'},body:JSON.stringify({world,color,revision:this.revision})}).catch(()=>{});}
 async logout(){await this.flush();await this.queue.catch(()=>{});await this.request('/auth/logout','POST',{});this.epoch++;this.account=null;this.pendingWorld=null;this.setStatus('local');}
}
export function answerRequestId(){const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');}
