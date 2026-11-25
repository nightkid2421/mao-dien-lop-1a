import express from 'express';
import {normalizeAvatar,validateAvatar} from '../src/avatar-config.js';
import {validateDrawing} from '../src/practice-artifact.js';
import {randomBytes,randomUUID,scrypt as scryptCallback,timingSafeEqual,createHash} from 'node:crypto';
import {promisify} from 'node:util';
import {answersMatch} from '../src/subjects.js';
import {STUDY_VERSION,course,subjectsForGrade,createCourseProgress,upgradeStudyState,selectGrade,validGrade} from '../src/curriculum/index.js';
import {restoreWorldState} from '../src/player-state.js';
import {getPlaygroundSlot} from '../src/playground-state.js';
import {isRideSlot,nextRideMotion} from '../src/ride-motion.js';
import {installChatRoutes, presenceTokenHash, readRoomChat} from './chat.js';

const scrypt=promisify(scryptCallback),cookieName='class1a_session';
const hash=value=>createHash('sha256').update(value).digest('hex');
const seats=Array.from({length:40},(_,i)=>{const col=i%8;return {n:i+1,x:(col-3.5)*1.75+(col<4?-.35:.35),z:-3.6+Math.floor(i/8)*2+.75};});
const initialState=()=>({score:0,grade:1,primaryGrade:1,studyVersion:STUDY_VERSION,otherGrades:{},subject:'math',subjects:{math:createCourseProgress(1,'math')},world:restoreWorldState(null,seats)});
const fail=(status,message)=>Object.assign(new Error(message),{status});
const publicPlayer=row=>({id:row.id,username:row.username,name:row.name,color:row.color,avatar:normalizeAvatar(row.avatar)});
const payload=row=>({player:publicPlayer(row),state:row.state,revision:row.revision});
const cookieToken=req=>(req.headers.cookie||'').split(';').map(p=>p.trim()).find(p=>p.startsWith(cookieName+'='))?.slice(cookieName.length+1);
const cookieOptions={httpOnly:true,sameSite:'strict',secure:process.env.VERCEL==='1'||process.env.COOKIE_SECURE==='true',path:'/',maxAge:30*86400000};

export function createApp(store){
 const app=express();app.disable('x-powered-by');
 app.use('/api',(_req,res,next)=>{res.set('Cache-Control','no-store');res.set('X-Content-Type-Options','nosniff');next();});
 app.use('/api',express.json({limit:'64kb'}));
 app.use('/api',(req,_res,next)=>{
  if(['GET','HEAD','OPTIONS'].includes(req.method))return next();
  if(req.get('x-school-client')!=='1'||!req.is('application/json'))return next(fail(403,'Yêu cầu không hợp lệ. Hãy tải lại trang.'));
  const origin=req.get('origin');if(origin){try{if(new URL(origin).host!==req.get('host'))return next(fail(403,'Nguồn yêu cầu không hợp lệ.'));}catch{return next(fail(403,'Nguồn yêu cầu không hợp lệ.'));}}
  next();
 });
 async function rateLimit(req,kind,limit){
  const address=req.get('x-vercel-forwarded-for')?.split(',')[0]||req.socket.remoteAddress||'unknown';
  const key=hash(kind+':'+address),now=Date.now();
  const {rows}=await store.query(`INSERT INTO auth_limits(key,count,expires_at) VALUES($1,1,$2)
   ON CONFLICT(key) DO UPDATE SET count=CASE WHEN auth_limits.expires_at<$3 THEN 1 ELSE auth_limits.count+1 END,
   expires_at=CASE WHEN auth_limits.expires_at<$3 THEN $2 ELSE auth_limits.expires_at END RETURNING count`,[key,now+900000,now]);
  if(rows[0].count>limit)throw fail(429,'Em thử quá nhiều lần. Hãy chờ 15 phút rồi thử lại nhé.');
 }
 async function currentCurriculum(row){
  const check=structuredClone(row.state);
  if(!upgradeStudyState(check))return row;
  return store.transaction(async tx=>{
   const locked=(await tx.query('SELECT * FROM players WHERE id=$1 FOR UPDATE',[row.id])).rows[0];
   if(!upgradeStudyState(locked.state))return locked;
   return (await tx.query('UPDATE players SET state=$1,revision=revision+1 WHERE id=$2 RETURNING *',[JSON.stringify(locked.state),row.id])).rows[0];
  });
 }
 async function session(req){const token=cookieToken(req);if(!token)throw fail(401,'Em hãy đăng nhập tài khoản để tiếp tục.');const {rows}=await store.query('SELECT p.* FROM players p JOIN sessions s ON s.player_id=p.id WHERE s.token_hash=$1 AND s.expires_at>$2',[hash(token),Date.now()]);if(!rows[0])throw fail(401,'Phiên đăng nhập đã hết hạn. Em đăng nhập lại nhé.');return rows[0];}
 async function signIn(row,res){row=await currentCurriculum(row);const token=randomBytes(32).toString('hex');await store.query('INSERT INTO sessions(token_hash,player_id,expires_at) VALUES($1,$2,$3)',[hash(token),row.id,Date.now()+cookieOptions.maxAge]);res.cookie(cookieName,token,cookieOptions);res.json(payload(row));}
 function credentials(body){const username=typeof body?.username==='string'?body.username.trim().toLowerCase():'';const password=body?.password;if(!/^[a-z0-9_]{3,24}$/.test(username)||typeof password!=='string'||password.length<8||password.length>128)throw fail(400,'Tên đăng nhập gồm 3–24 chữ không dấu, số hoặc _. Mật khẩu từ 8–128 ký tự.');return {username,password};}
 app.get('/api/health',async(_req,res)=>{await store.query('SELECT 1');res.json({ok:true});});
 app.post('/api/auth/register',async(req,res)=>{
  await rateLimit(req,'register',15);const {username,password}=credentials(req.body);const name=typeof req.body.name==='string'?req.body.name.trim():'';if(typeof name!=='string'||!name||name.length>20)throw fail(400,'Tên nhân vật từ 1–20 ký tự.');
  const salt=randomBytes(16).toString('hex'),passwordHash=(await scrypt(password,salt,64)).toString('hex');const color=/^#[a-f0-9]{6}$/i.test(req.body.color)?req.body.color:'#ed9b57';
  let avatar;try{avatar=req.body.avatar===undefined?normalizeAvatar(null):validateAvatar(req.body.avatar);}catch(error){throw fail(400,error.message);}
  let row;try{const result=await store.query('INSERT INTO players(id,username,name,password_hash,salt,color,state,created_at,avatar) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *',[randomUUID(),username,name,passwordHash,salt,color,JSON.stringify(initialState()),Date.now(),JSON.stringify(avatar)]);row=result.rows[0];}catch(error){if(error.code==='23505')throw fail(409,'Tên đăng nhập này đã có bạn sử dụng. Em chọn tên khác nhé.');throw error;}
  await signIn(row,res);
 });
 app.post('/api/auth/login',async(req,res)=>{await rateLimit(req,'login',40);const {username,password}=credentials(req.body);const {rows}=await store.query('SELECT * FROM players WHERE username=$1',[username]);const row=rows[0];const derived=await scrypt(password,row?.salt||'unknown-account-fixed-salt',64);const expected=row?Buffer.from(row.password_hash,'hex'):Buffer.alloc(64);if(!row||!timingSafeEqual(derived,expected))throw fail(401,'Tên đăng nhập hoặc mật khẩu chưa đúng.');await signIn(row,res);});
 app.get('/api/auth/me',async(req,res)=>res.json(payload(await currentCurriculum(await session(req)))));
 app.post('/api/auth/logout',async(req,res)=>{const token=cookieToken(req);if(token)await store.query('DELETE FROM sessions WHERE token_hash=$1',[hash(token)]);res.clearCookie(cookieName,{...cookieOptions,maxAge:undefined});res.json({ok:true});});
 app.post('/api/auth/change-password',async(req,res)=>{
  await rateLimit(req,'change-password',15);
  let userRow=null;
  const token=cookieToken(req);
  if(token){
   const {rows}=await store.query('SELECT p.* FROM players p JOIN sessions s ON s.player_id=p.id WHERE s.token_hash=$1 AND s.expires_at>$2',[hash(token),Date.now()]);
   userRow=rows[0]||null;
  }
  const username=typeof req.body?.username==='string'?req.body.username.trim().toLowerCase():'';
  if(!userRow){
   if(!username)throw fail(400,'Em hãy nhập tên đăng nhập.');
   const {rows}=await store.query('SELECT * FROM players WHERE username=$1',[username]);
   userRow=rows[0]||null;
  }
  const oldPassword=req.body?.oldPassword;
  const newPassword=req.body?.newPassword;
  if(typeof oldPassword!=='string'||!oldPassword)throw fail(400,'Em hãy nhập mật khẩu hiện tại.');
  if(typeof newPassword!=='string'||newPassword.length<8||newPassword.length>128)throw fail(400,'Mật khẩu mới từ 8–128 ký tự.');
  if(oldPassword===newPassword)throw fail(400,'Mật khẩu mới phải khác mật khẩu hiện tại.');

  const derived=await scrypt(oldPassword,userRow?.salt||'unknown-account-fixed-salt',64);
  const expected=userRow?Buffer.from(userRow.password_hash,'hex'):Buffer.alloc(64);
  if(!userRow||!timingSafeEqual(derived,expected))throw fail(401,'Tên đăng nhập hoặc mật khẩu hiện tại chưa đúng.');

  const newSalt=randomBytes(16).toString('hex');
  const newHash=(await scrypt(newPassword,newSalt,64)).toString('hex');
  await store.query('UPDATE players SET password_hash=$1,salt=$2 WHERE id=$3',[newHash,newSalt,userRow.id]);
  res.json({ok:true,message:'Đổi mật khẩu thành công.'});
 });
 app.post('/api/auth/delete-account',async(req,res)=>{
  const identity=await session(req);
  await store.query('DELETE FROM presence WHERE player_id=$1',[identity.id]);
  await store.query('DELETE FROM players WHERE id=$1',[identity.id]);
  const token=cookieToken(req);
  if(token)await store.query('DELETE FROM sessions WHERE token_hash=$1',[hash(token)]);
  res.clearCookie(cookieName,{...cookieOptions,maxAge:undefined});
  res.json({ok:true});
 });
 app.post('/api/admin/remove-player',async(req,res)=>{
  const secret=req.body?.secret||req.headers['x-admin-secret'];
  const expected=process.env.ADMIN_SECRET||'mao-dien-admin-sec-98f2b7a1e0c4';
  if(!secret||secret!==expected)throw fail(403,'Không có quyền quản trị.');
  const target=typeof req.body?.name==='string'?req.body.name.trim():'';
  const id=typeof req.body?.id==='string'?req.body.id.trim():'';
  if(!target&&!id)throw fail(400,'Thiếu tên hoặc ID tài khoản cần xóa.');
  const {rows}=await store.query(
   'DELETE FROM players WHERE id=$1 OR LOWER(name)=LOWER($2) OR LOWER(username)=LOWER($2) RETURNING id, username, name',
   [id||null,target||null]
  );
  for(const row of rows){
   await store.query('DELETE FROM presence WHERE player_id=$1',[row.id]);
  }
  res.json({ok:true,deleted:rows});
 });
 app.post('/api/admin/reset-password',async(req,res)=>{
  const secret=req.body?.secret||req.headers['x-admin-secret'];
  const expected=process.env.ADMIN_SECRET||'mao-dien-admin-sec-98f2b7a1e0c4';
  if(!secret||secret!==expected)throw fail(403,'Không có quyền quản trị.');
  const target=typeof req.body?.username==='string'?req.body.username.trim().toLowerCase():'';
  const newPassword=req.body?.newPassword;
  if(!target)throw fail(400,'Thiếu tên đăng nhập cần đổi mật khẩu.');
  if(typeof newPassword!=='string'||newPassword.length<8||newPassword.length>128)throw fail(400,'Mật khẩu mới từ 8–128 ký tự.');
  const {rows}=await store.query('SELECT id,username,name FROM players WHERE username=$1',[target]);
  if(!rows[0])throw fail(404,'Không tìm thấy tài khoản.');
  const newSalt=randomBytes(16).toString('hex');
  const newHash=(await scrypt(newPassword,newSalt,64)).toString('hex');
  await store.query('UPDATE players SET password_hash=$1,salt=$2 WHERE id=$3',[newHash,newSalt,rows[0].id]);
  res.json({ok:true,player:rows[0]});
 });
 app.post('/api/admin/set-score',async(req,res)=>{
  const secret=req.body?.secret||req.headers['x-admin-secret'];
  const expected=process.env.ADMIN_SECRET||'mao-dien-admin-sec-98f2b7a1e0c4';
  if(!secret||secret!==expected)throw fail(403,'Không có quyền quản trị.');
  const username=typeof req.body?.username==='string'?req.body.username.trim().toLowerCase():'';
  const name=typeof req.body?.name==='string'?req.body.name.trim():'';
  const id=typeof req.body?.id==='string'?req.body.id.trim():'';
  const score=req.body?.score;
  if(!username&&!name&&!id)throw fail(400,'Thiếu username, tên hoặc ID tài khoản.');
  if(!Number.isInteger(score)||score<-100000||score>1000000)throw fail(400,'Điểm phải là số nguyên hợp lệ.');
  const updated=await store.transaction(async tx=>{
   const {rows}=id
    ? await tx.query('SELECT * FROM players WHERE id=$1 FOR UPDATE',[id])
    : username
     ? await tx.query('SELECT * FROM players WHERE LOWER(username)=LOWER($1) FOR UPDATE',[username])
     : await tx.query('SELECT * FROM players WHERE LOWER(name)=LOWER($1) FOR UPDATE',[name]);
   if(!rows.length)throw fail(404,'Không tìm thấy tài khoản.');
   if(rows.length>1){
    const err=fail(409,'Tìm thấy nhiều tài khoản trùng tên. Hãy truyền username hoặc id chính xác.');
    err.matches=rows.map(r=>({id:r.id,username:r.username,name:r.name,score:r.state?.score??0}));
    throw err;
   }
   const row=rows[0];
   const previousScore=row.state?.score??0;
   row.state={...row.state,score};
   const saved=(await tx.query('UPDATE players SET state=$1,revision=revision+1 WHERE id=$2 RETURNING id,username,name,revision,state',[JSON.stringify(row.state),row.id])).rows[0];
   return {id:saved.id,username:saved.username,name:saved.name,previousScore,score:saved.state.score,revision:saved.revision};
  });
  res.json({ok:true,player:updated});
 });

 async function mutate(req,change){const identity=await session(req);return store.transaction(async tx=>{
  const {rows}=await tx.query('SELECT * FROM players WHERE id=$1 FOR UPDATE',[identity.id]);const row=rows[0];
  const requestId=req.body.requestId;
  if(req.path==='/api/answer'&&typeof requestId==='string'){
   const cached=await tx.query('SELECT result FROM answer_requests WHERE player_id=$1 AND request_id=$2',[row.id,requestId]);if(cached.rows[0])return {...payload(row),result:cached.rows[0].result};
  }
  if(!Number.isInteger(req.body.revision)||req.body.revision!==row.revision){const error=fail(409,'Trạng thái đã thay đổi trên máy khác. Đã tải bản mới nhất, em thử lại nhé.');error.latest=payload(row);throw error;}
  upgradeStudyState(row.state);
  const result=await change(row,tx);
  const updated=await tx.query('UPDATE players SET state=$1,color=$2,avatar=$3,revision=revision+1 WHERE id=$4 RETURNING *',[JSON.stringify(row.state),row.color,JSON.stringify(normalizeAvatar(row.avatar)),row.id]);
  if(req.path==='/api/answer')await tx.query('INSERT INTO answer_requests(player_id,request_id,result) VALUES($1,$2,$3)',[row.id,requestId,JSON.stringify(result)]);
  return {...payload(updated.rows[0]),...(result?{result}:{})};
 });}
 app.put('/api/state',async(req,res)=>res.json(await mutate(req,row=>{
  // Scores, lessons and tasks supplied by a client are deliberately ignored.
  if(req.body.world)row.state.world=restoreWorldState(req.body.world,seats);
  if(/^#[a-f0-9]{6}$/i.test(req.body.color))row.color=req.body.color;
 })));
 app.post('/api/avatar',async(req,res)=>res.json(await mutate(req,row=>{try{row.avatar=validateAvatar(req.body.avatar);}catch(error){throw fail(400,error.message);}if(req.body.color!==undefined){if(typeof req.body.color!=='string'||!/^#[a-f0-9]{6}$/i.test(req.body.color))throw fail(400,'Màu cặp không hợp lệ.');row.color=req.body.color;}})));
 app.post('/api/subject',async(req,res)=>res.json(await mutate(req,row=>{const subject=req.body.subject;if(!Object.hasOwn(subjectsForGrade(row.state.grade),subject))throw fail(400,'Môn học không hợp lệ.');row.state.subject=subject;row.state.subjects[subject]??=createCourseProgress(row.state.grade,subject);upgradeStudyState(row.state);})));
 app.post('/api/answer',async(req,res)=>{
  if(typeof req.body.requestId!=='string'||!/^[a-zA-Z0-9-]{16,80}$/.test(req.body.requestId))throw fail(400,'Thiếu mã câu trả lời.');
  if(typeof req.body.answer!=='string'||!req.body.answer.trim()||req.body.answer.length>80)throw fail(400,'Em hãy nhập đáp án hợp lệ.');
  res.json(await mutate(req,row=>{
   let subject=row.state.subject;
   if(req.body.subject&&req.body.subject!==subject&&Object.hasOwn(subjectsForGrade(row.state.grade),req.body.subject)){
    row.state.subject=req.body.subject;subject=req.body.subject;row.state.subjects[subject]??=createCourseProgress(row.state.grade,subject);upgradeStudyState(row.state);
   }
   let lesson=row.state.subjects[subject];
   if(lesson&&req.body.curriculumVersion&&req.body.curriculumVersion!==lesson.curriculumVersion){
    upgradeStudyState(row.state);lesson=row.state.subjects[subject];
   }
   const index=req.body.index;
   if((req.body.grade===undefined?!(row.state.grade===1&&subject==='math'):req.body.grade!==row.state.grade)||!lesson||req.body.curriculumVersion!==lesson.curriculumVersion||req.body.subject!==subject||req.body.level!==lesson.level||!Number.isInteger(index)||index<0||index>=lesson.tasks.length){const conflict=fail(409,'Bài học đã thay đổi. Em mở lại câu hỏi nhé.');conflict.latest=payload(row);throw conflict;}
   const exercise=lesson.tasks[index];if(exercise.solved)return {correct:true,delta:0,alreadySolved:true,hint:exercise.hint};
   const correct=answersMatch(exercise,req.body.answer);const delta=correct?1:-1;row.state.score+=delta;if(correct)exercise.solved=true;return {correct,delta,hint:exercise.hint,complete:lesson.tasks.every(t=>t.solved)};
  }));
 });
 app.post('/api/next-lesson',async(req,res)=>res.json(await mutate(req,row=>{
  const {grade,subject,subjects}=row.state;
  let lesson=subjects[subject];
  if(lesson&&req.body.curriculumVersion&&req.body.curriculumVersion!==lesson.curriculumVersion){
   upgradeStudyState(row.state);lesson=row.state.subjects[subject];
  }
  const selected=course(grade,subject);
  if((req.body.grade===undefined?!(grade===1&&subject==='math'):req.body.grade!==grade)||!lesson||req.body.curriculumVersion!==lesson.curriculumVersion){const conflict=fail(409,'Em tải lại bài đang học nhé.');conflict.latest=payload(row);throw conflict;}
  if(!lesson.tasks.every(t=>t.solved))throw fail(400,`Em hoàn thành đủ ${lesson.tasks.length} câu trước nhé.`);
  if(lesson.level>=selected.lessons.length)return {courseComplete:true};
  delete lesson.practiceResponse;Object.assign(lesson,createCourseProgress(grade,subject,lesson.level+1));
 })));
 app.post('/api/grade',async(req,res)=>res.json(await mutate(req,row=>{if(!validGrade(req.body.grade))throw fail(400,'Em chọn một khối lớp đang có trong danh mục nhé.');selectGrade(row.state,req.body.grade);})));
 app.post('/api/practice',async(req,res)=>res.json(await mutate(req,async(row,tx)=>{
  const {grade,subject}=row.state,lesson=row.state.subjects[subject];
  if(req.body.grade!==grade||req.body.subject!==subject||req.body.lessonId!==lesson.lessonId)throw fail(409,'Bài thực hành đã thay đổi. Em mở lại nhé.');
  if(typeof req.body.text!=='string'||req.body.text.length>4000)throw fail(400,'Bài ghi chép tối đa 4000 kí tự.');
  let artifact=null;try{artifact=validateDrawing(req.body.artifact);}catch(error){throw fail(400,error.message);}
  if(artifact&&subject!=='art')throw fail(400,'Chỉ lưu bản vẽ trong môn Mĩ thuật.');
  lesson.practiceResponse={...(artifact?{artifact}:{}),text:req.body.text.trim(),status:'submitted',updatedAt:Date.now()};await tx.query('INSERT INTO practice_submissions(player_id,grade,subject,lesson_id,body,updated_at,artifact) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(player_id,grade,subject,lesson_id) DO UPDATE SET body=EXCLUDED.body,updated_at=EXCLUDED.updated_at,artifact=EXCLUDED.artifact',[row.id,grade,subject,lesson.lessonId,lesson.practiceResponse.text,lesson.practiceResponse.updatedAt,artifact?JSON.stringify(artifact):null]);return {saved:true};
 })));
 app.get('/api/practice',async(req,res)=>{const row=await session(req),{rows}=await store.query('SELECT grade,subject,lesson_id,body,updated_at,artifact FROM practice_submissions WHERE player_id=$1 AND grade=$2 AND subject=$3 ORDER BY updated_at DESC LIMIT 30',[row.id,row.state.grade,row.state.subject]);res.json({entries:rows});});
 app.get('/api/leaderboard',async(req,res)=>{const me=await session(req);const {rows}=await store.query(`SELECT id,name,color,(state->>'score')::integer AS score,state->>'subject' AS subject,COALESCE((state->>'grade')::integer,1) AS grade,
    (state->'subjects'->(state->>'subject')->>'level')::integer AS level FROM players ORDER BY (state->>'score')::integer DESC,name ASC,id ASC LIMIT 200`);
  const mine=await store.query(`SELECT COUNT(*)::integer+1 AS rank FROM players WHERE (state->>'score')::integer>$1`,[me.state.score]);
  res.json({players:rows,myRank:mine.rows[0].rank,myScore:me.state.score,total:Number((await store.query('SELECT COUNT(*)::integer AS total FROM players')).rows[0].total)});
 });
 app.post('/api/presence',async(req,res)=>{
  const serverReceivedAt=Date.now();
  const clientId=typeof req.body?.clientId==='string'&&/^[a-zA-Z0-9_-]{8,64}$/.test(req.body.clientId)?req.body.clientId:null;
  if(!clientId)throw fail(400,'clientId không hợp lệ.');
  const chatTokenHash=presenceTokenHash(req.body?.chatToken);
  const token=cookieToken(req);let user=null;
  if(token){const {rows}=await store.query('SELECT p.id,p.name,p.color,p.avatar FROM players p JOIN sessions s ON s.player_id=p.id WHERE s.token_hash=$1 AND s.expires_at>$2',[hash(token),Date.now()]);user=rows[0]||null;}
  const mode=req.body?.mode==='class'?'class':'yard';
  const activity=getPlaygroundSlot(req.body?.activitySlot);
  const activitySlot=mode==='yard' ? activity?.id??null : null;
  const x=Number.isFinite(req.body?.x)?Math.max(-50,Math.min(50,Number(req.body.x))):0;
  const y=Number.isFinite(req.body?.y)?Math.max(-10,Math.min(20,Number(req.body.y))):0;
  const z=Number.isFinite(req.body?.z)?Math.max(-50,Math.min(50,Number(req.body.z))):0;
  const rot=Number.isFinite(req.body?.rot)?Number(req.body.rot):0;
  const seated=Boolean(req.body?.seated);
  const seatNumber=Number.isInteger(req.body?.seatNumber)&&req.body.seatNumber>=1&&req.body.seatNumber<=40?req.body.seatNumber:null;
  const playerId=user?.id||null;
  const name=user?.name||(typeof req.body?.name==='string'&&req.body.name.trim()?req.body.name.trim().slice(0,24):'Bạn nhỏ');
  const color=user?.color||(/^#[a-f0-9]{6}$/i.test(req.body?.color)?req.body.color:'#ed9b57');
  const avatar=normalizeAvatar(user?.avatar??req.body?.avatar);
  const now=Date.now(),cutoff=now-6000;
  await store.query('DELETE FROM presence WHERE updated_at < $1',[cutoff]);
  const previous=isRideSlot(activitySlot)?(await store.query('SELECT activity_slot,activity_motion FROM presence WHERE id=$1',[clientId])).rows[0]:null;
  let activityMotion=null;
  const upsert=async slot=>{
   activityMotion=nextRideMotion(previous?.activity_motion,previous?.activity_slot,slot,{playing:req.body.activityPlaying,level:req.body.activityLevel},now);
   const result=await store.query(`INSERT INTO presence(id,player_id,name,color,mode,x,y,z,rot,seated,seat_number,updated_at,activity_slot,chat_token_hash,activity_motion,avatar)
    VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
    ON CONFLICT(id) DO UPDATE SET
      player_id=EXCLUDED.player_id,name=EXCLUDED.name,color=EXCLUDED.color,mode=EXCLUDED.mode,
      x=EXCLUDED.x,y=EXCLUDED.y,z=EXCLUDED.z,rot=EXCLUDED.rot,seated=EXCLUDED.seated,
      seat_number=EXCLUDED.seat_number,updated_at=EXCLUDED.updated_at,activity_slot=EXCLUDED.activity_slot,
      chat_token_hash=EXCLUDED.chat_token_hash,activity_motion=EXCLUDED.activity_motion,avatar=EXCLUDED.avatar
    WHERE presence.chat_token_hash IS NULL OR presence.chat_token_hash=EXCLUDED.chat_token_hash RETURNING id`,
    [clientId,playerId,name,color,mode,x,y,z,rot,slot?false:seated,slot?null:seatNumber,now,slot,chatTokenHash,activityMotion?JSON.stringify(activityMotion):null,JSON.stringify(avatar)]);
   if(!result.rows.length)throw fail(403,'Phiên nhiều người chơi không hợp lệ. Em tải lại trang nhé.');
  };
  let acceptedSlot=activitySlot,activityError=null;
  // PostgreSQL's unique index arbitrates simultaneous claims across serverless instances.
  try{await upsert(acceptedSlot);}catch(error){
    if(error.code!=='23505'||error.constraint!=='idx_presence_activity_slot')throw error;
    acceptedSlot=null;activityError='occupied';await upsert(null);
  }
  const {rows}=await store.query(`SELECT id,player_id,name,color,mode,x,y,z,rot,seated,seat_number,updated_at,activity_slot,activity_motion,avatar FROM presence WHERE id!=$1 AND updated_at>=$2 ORDER BY updated_at DESC LIMIT 60`,[clientId,cutoff]);
  const chat=chatTokenHash?await readRoomChat(store,mode,Date.now(),req.body.chatKnownIds):undefined;
  res.json({serverReceivedAt,serverTime:Date.now(),self:{activitySlot:acceptedSlot,activityMotion},activityError,chat,others:rows.map(r=>({id:r.id,playerId:r.player_id,name:r.name,color:r.color,avatar:normalizeAvatar(r.avatar),mode:r.mode,x:Number(r.x),y:Number(r.y),z:Number(r.z),rot:Number(r.rot),seated:Boolean(r.seated),seatNumber:r.seat_number?Number(r.seat_number):null,activitySlot:r.activity_slot??null,activityMotion:r.activity_motion??null}))});
 });
 app.post('/api/presence/leave',async(req,res)=>{
  const clientId=typeof req.body?.clientId==='string'?req.body.clientId:null;
  if(clientId)await store.query('DELETE FROM presence WHERE id=$1 AND (chat_token_hash IS NULL OR chat_token_hash=$2)',[clientId,presenceTokenHash(req.body?.chatToken)]);
  res.json({ok:true});
 });
 installChatRoutes(app,store);
 app.use('/api',(_req,res)=>res.status(404).json({message:'Không tìm thấy chức năng này.'}));
 app.use((error,_req,res,_next)=>{const status=error.status||500;if(status===500)console.error('API error:',error.code||error.name);res.status(status).json({message:status===500?'Máy chủ đang bận. Em thử lại sau nhé.':error.message,...(error.latest?{latest:error.latest}:{})});});
 return app;
}
