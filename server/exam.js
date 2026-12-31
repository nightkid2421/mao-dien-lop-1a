import {createHash,timingSafeEqual} from 'node:crypto';
import {validateMeta,validateMatrix,totals,promptFor,readQuestions} from '../public/de-thi/core.mjs';

const digest=s=>createHash('sha256').update(s).digest();
const teacherFail=(res,status,message)=>res.status(status).json({message});
export function examConfig(env){
 const daily=Number(env.EXAM_AI_DAILY_LIMIT);
 return env.EXAM_AI_ENABLED==='true'&&typeof env.EXAM_AI_ACCESS==='string'&&env.EXAM_AI_ACCESS.length>=32&&env.EXAM_AI_ACCESS.length<=200&&
 typeof env.EXAM_AI_KEY==='string'&&!!env.EXAM_AI_KEY.trim()&&typeof env.EXAM_AI_MODEL==='string'&&/^[a-zA-Z0-9_.:-]{1,100}$/.test(env.EXAM_AI_MODEL)&&
 Number.isInteger(daily)&&daily>=1&&daily<=100
 ?{access:env.EXAM_AI_ACCESS,key:env.EXAM_AI_KEY,model:env.EXAM_AI_MODEL,daily}:null;
}
export function installExamRoutes(app,store,{env=process.env,fetcher=globalThis.fetch,clock=Date.now}={}){
 app.get('/api/exam/status',(_req,res)=>res.json({enabled:!!examConfig(env)}));
 app.post('/api/exam/generate',async(req,res)=>{
  const config=examConfig(env);
  if(!config)return teacherFail(res,503,'Chưa cấu hình AI trực tiếp. Hãy dùng kho câu hỏi, nhập JSON hoặc soạn thủ công.');
  const access=req.get('x-exam-access');
  if(typeof access!=='string'||access.length>200||!timingSafeEqual(digest(access),digest(config.access)))return teacherFail(res,403,'Không có quyền tạo đề bằng AI.');
  if(req.body?.consent!==true)return teacherFail(res,400,'Cần xác nhận quyền gửi ngữ liệu và chi phí API.');
  let meta,rows;
  try{
   const m=req.body.meta;validateMeta(m);
   meta={grade:m.grade,subject:m.subject,kind:m.kind,title:m.title,minutes:m.minutes,source:m.source,school:''};
   rows=validateMatrix(req.body.rows).map(r=>({id:r.id,topic:r.topic,objective:r.objective,level:r.level,type:r.type,count:r.count,points:r.points}));
   if(totals(rows).count>40)throw Error('Mỗi lượt AI tối đa 40 câu.');
  }catch(e){return teacherFail(res,400,e.message);}
  // Shared, persistent daily cap, independent of IP; count before API call and
  // count failures too. Existing auth_limits schema stores only opaque hash/count.
  try{
   const now=clock(),end=(Math.floor(now/86400000)+1)*86400000,key=digest('teacher-exam-ai-global-v1').toString('hex');
   const {rows:result}=await store.query(`INSERT INTO auth_limits(key,count,expires_at) VALUES($1,1,$2)
      ON CONFLICT(key) DO UPDATE SET count=CASE WHEN auth_limits.expires_at<=$3 THEN 1 ELSE auth_limits.count+1 END,
      expires_at=CASE WHEN auth_limits.expires_at<=$3 THEN $2 ELSE auth_limits.expires_at END RETURNING count`,[key,end,now]);
   if(result[0].count>config.daily)return teacherFail(res,429,'Đã đạt giới hạn lượt AI hôm nay (UTC). Không phát sinh gọi API mới.');
  }catch{return teacherFail(res,503,'Không kiểm tra được giới hạn API; tạm dừng tạo AI.');}
  try{
   const request={model:config.model,input:promptFor(meta,rows),store:false,max_output_tokens:Math.min(18000,1400+totals(rows).count*350),text:{format:{type:'json_object'}}};
   const response=await fetcher('https://api.openai.com/v1/responses',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+config.key},body:JSON.stringify(request),signal:AbortSignal.timeout(20000),redirect:'error'});
   if(!response.ok)return teacherFail(res,502,'Dịch vụ AI báo lỗi hoặc hết hạn mức. Không tự thử lại.');
   const raw=await response.json();
   if(raw.status!=='completed')return teacherFail(res,502,'AI chưa trả đủ nội dung. Hãy giảm số câu hoặc nhập JSON.');
   const output=raw.output?.flatMap(item=>item.type==='message'&&item.role==='assistant'?item.content??[]:[]).filter(c=>c.type==='output_text').map(c=>c.text).join('');
   if(typeof output!=='string'||!output||output.length>600000)return teacherFail(res,502,'Kết quả AI không phù hợp.');
   let questions;
   try{questions=readQuestions(JSON.parse(output),rows).map(q=>({...q,origin:'AI OpenAI · Dự thảo cần giáo viên xác minh'}));}
   catch{return teacherFail(res,422,'Kết quả AI sai cấu trúc ma trận hoặc thiếu đáp án/điểm. Chưa nhập vào đề.');}
   return res.json({questions});
  }catch{return teacherFail(res,502,'AI chưa trả kết quả trong thời gian cho phép. Không tự thử lại.');}
 });
}
