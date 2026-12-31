import {TYPES,levelName,normalize,money,cents,autoMatrix,validateMeta,validateMatrix,totals,slotsFor,blankQuestion,fromBank,readQuestions,promptFor,numberedQuestions,keyText,splitLines,importMatrixText,autoScoreConfig} from './core.mjs';
import {pilotBank} from './bank.mjs';
import {docx} from './docx.mjs';
const $=id=>document.getElementById(id), root=$('workspace');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const options=(values,selected)=>values.map(([v,label])=>'<option value="'+esc(v)+'"'+(String(v)===String(selected)?' selected':'')+'>'+esc(label)+'</option>').join('');
const field=(label,html,wide=false)=>'<label class="field'+(wide?' wide':'')+'">'+label+html+'</label>';
const input=(key,val,type='text',attrs='')=>'<input data-meta="'+key+'" value="'+esc(val)+'" type="'+type+'" '+attrs+'>';
const txt=(key,val,attrs='')=>'<textarea data-meta="'+key+'" '+attrs+'>'+esc(val)+'</textarea>';
const stages=[['Thiết lập','Môn, lớp, nội dung','Bắt đầu từ nội dung','Xác định đúng mục tiêu, phạm vi và hình thức trước khi lập ma trận.'],['Ma trận','Chốt số câu & điểm','Xây ma trận đề','Tùy chỉnh chủ đề, mức độ và dạng câu. Tổng điểm phải bằng 10.'],['Câu hỏi','Tạo đề & biên tập','Tạo và rà soát câu hỏi','Chọn câu từ kho hoặc nhập từ AI. Kiểm tra từng đáp án, giữ đúng cấu trúc ma trận.'],['Xuất đề','Word & hướng dẫn chấm','Hoàn thiện bộ tài liệu','Xem bản học sinh trước, rồi xuất riêng đáp án, ma trận và bản đặc tả.']];
let bank=[...pilotBank],bankReady=false,aiEnabled=false,step=0,approved='',reviewed=false,busy=false;
let state;
const defaults=()=>({version:1,meta:{grade:5,subject:'Toán',kind:'exam',title:'Đề kiểm tra môn Toán',school:'',minutes:40,source:''},topicText:'Phân số | Nhận biết phân số, thực hiện phép tính và giải bài toán liên quan.',config:{mcq:{count:10,points:1000},tf:{count:0,points:0},short:{count:0,points:0},essay:{count:0,points:0}},weights:[40,30,30],rows:[],questions:[]});
state=defaults();
const fingerprint=()=>JSON.stringify([state.meta.grade,state.meta.subject,state.meta.kind,state.meta.source,state.rows]);
function locked(){return !!approved&&approved===fingerprint();}
function currentQs(){return readQuestions(state.questions,state.rows);}
function canReview(){try{validateMeta(state.meta);if(!locked())return false;currentQs();return true;}catch{return false;}}
function msg(s,error=false){const m=$('message');m.hidden=!s;m.textContent=s||'';m.classList.toggle('error',error);}
function warn(s){msg(s,true);const box=$('setup-status');if(step===0&&box){box.textContent=s;box.className='callout warning';}}
function markEdit(){reviewed=false;updateSummary();renderSteps();}
function renderSteps(){
 $('steps').innerHTML=stages.map(([title,sub],i)=>'<button class="step '+(step===i?'active':'')+'" data-step="'+i+'" '+(step===i?'aria-current="step"':'')+' '+(busy||i===1&&!state.rows.length||i===2&&!locked()||i===3&&!canReview()?'disabled':'')+'><span class="num">'+(i+1)+'</span><span>'+title+'<small>'+sub+'</small></span></button>').join('');
}
function updateSummary(){
 const rows=state.rows,t=rows.length?totals(rows):{count:Object.values(state.config).reduce((a,r)=>a+(Number(r.count)||0),0),points:Object.values(state.config).reduce((a,r)=>a+(Number(r.points)||0),0)};
 let proposed=rows;try{if(!rows.length)proposed=autoMatrix(splitLines(state.topicText),state.config,state.weights);}catch{proposed=[];}const levels=[1,2,3].map(l=>totals(proposed.filter(r=>r.level===l)));
 const width=levels.reduce((s,l)=>s+l.points,0);
 $('summary').innerHTML='<span class="tag">'+(state.meta.grade<=5?'TIỂU HỌC':state.meta.grade<=9?'THCS':'THPT')+'</span><h3>'+esc(state.meta.title||'Đề chưa đặt tên')+'</h3><p class="muted">'+esc(state.meta.subject)+' · Lớp '+state.meta.grade+' · '+esc(state.meta.minutes)+' phút</p><div class="summary-metric"><div class="metric"><b>'+t.count+'</b><small>Câu hỏi</small></div><div class="metric"><b>'+money(t.points)+'</b><small>Điểm / 10</small></div></div><div class="meter" aria-label="Phân bố điểm theo mức">'+levels.map(l=>'<span style="width:'+Math.max(0,Math.min(100,width?l.points/width*100:0))+'%"></span>').join('')+'</div>'+levels.map((l,i)=>'<div class="legend-row"><span>'+levelName(state.meta.grade,i+1)+'</span><b>'+money(l.points)+' đ</b></div>').join('')+'<div class="callout '+(locked()?'':'warning')+'">'+(reviewed&&canReview()?'✓ Đã xác nhận rà soát':locked()?'✓ Ma trận đã chốt':'Ma trận chưa chốt')+'</div>';
 updateSetupStatus();
}
const pickTopics=()=>[...new Set(bank.filter(q=>q.grade===Number(state.meta.grade)&&normalize(q.subject)===normalize(state.meta.subject)).map(q=>q.topic))];
const subjectChoices=()=>[...new Set([...bank.filter(q=>q.grade===state.meta.grade).map(q=>q.subject),'Toán','Tin học','Tiếng Việt','Ngữ văn','Tiếng Anh','Vật lí','Hóa học','Sinh học','Lịch sử','Địa lí','Công nghệ'])];
const bankTopicNote=t=>{
 const list=bank.filter(q=>q.grade===state.meta.grade&&normalize(q.subject)===normalize(state.meta.subject)&&q.topic===t);
 return list.length+' câu · '+Object.entries(TYPES).flatMap(([type,name])=>{const n=list.filter(q=>q.type===type).length;return n?[n+' '+name.toLowerCase()]:[]}).join(', ');
};
function refreshSetupChoices(){
 if(step!==0||!$('bank-topic'))return;
 const m=state.meta,select=$('bank-topic'),previous=select.value,topics=pickTopics();
 $('subjects').innerHTML=subjectChoices().map(v=>'<option value="'+esc(v)+'">').join('');
 select.innerHTML='<option value="">Chọn nguồn phù hợp với môn và lớp</option>'+topics.map(t=>'<option value="'+esc(t)+'">'+esc(t)+' — '+esc(bankTopicNote(t))+'</option>').join('');
 if(topics.includes(previous))select.value=previous;
 $('bank-note').textContent=!bankReady?'Đang tải kho học liệu.':topics.length?'Chọn để điền chủ đề. Bấm tạo ma trận để nhận gợi ý yêu cầu cần đạt.':'Kho chưa có nội dung lớp/môn này. Có thể tự nhập chủ đề, soạn câu hoặc dùng AI.';
 $('framework').textContent='Khung '+(m.grade<=5?'TT 27 – Mức 1/2/3':'TT 22 – Biết, Hiểu, Vận dụng')+'. Tỷ lệ dưới đây là gợi ý chỉnh được, không phải tỷ lệ bắt buộc.';
 for(const el of root.querySelectorAll('[data-weight-label]'))el.textContent=levelName(m.grade,+el.dataset.weightLabel+1)+' (%)';
 updateSummary();
}
function updateSetupStatus(){
 const box=$('setup-status');if(step!==0||!box)return;
 try{
  validateMeta(state.meta);const topics=splitLines(state.topicText),t=totals(autoMatrix(topics,state.config,state.weights));
  box.className='callout';box.textContent='✓ Sẵn sàng: '+t.count+' câu · '+money(t.points)+' điểm · tỷ lệ 100%.'+(topics.some(t=>!t.objective.trim())?' Yêu cầu cần đạt sẽ được gợi ý để thầy cô rà soát.':'');
 }catch(e){box.className='callout warning';box.textContent=e.message;}
}
function renderSetup(){
 const m=state.meta, choices=[...new Set(bank.filter(q=>q.grade===m.grade).map(q=>q.subject))];
 root.innerHTML='<section class="panel"><h3>1. Thông tin đề</h3><p class="muted">Lớp 1–12; môn học tùy nhập. Kho có sẵn chỉ là một phần nhỏ, không phải kho đề toàn chương trình.</p><div class="grid">'+field('Khối lớp','<select data-meta="grade">'+options(Array.from({length:12},(_,i)=>[i+1,'Lớp '+(i+1)]),m.grade)+'</select>')+field('Môn học',input('subject',m.subject,'text','maxlength="80" list="subjects"')+'<datalist id="subjects">'+[...new Set([...choices,'Toán','Tin học','Tiếng Việt','Ngữ văn','Tiếng Anh','Vật lí','Hóa học','Sinh học','Lịch sử','Địa lí','Công nghệ'])].map(v=>'<option value="'+esc(v)+'">').join('')+'</datalist>')+field('Loại tài liệu','<select data-meta="kind">'+options([['exam','Đề kiểm tra'],['practice','Đề ôn tập']],m.kind)+'</select>')+field('Thời gian (phút)',input('minutes',m.minutes,'number','min="5" max="180"'))+field('Tiêu đề',input('title',m.title,'text','maxlength="150"'),true)+field('Đơn vị / trường (không bắt buộc)',input('school',m.school,'text','maxlength="150"'),true)+'</div><div id="framework" class="callout">Khung '+(m.grade<=5?'TT 27 – Mức 1/2/3':'TT 22 – Biết, Hiểu, Vận dụng')+'. Tỷ lệ dưới đây là gợi ý chỉnh được, không phải tỷ lệ bắt buộc.</div></section><section class="panel"><h3>2. Chủ đề và yêu cầu cần đạt</h3><p class="muted">Chỉ cần nhập tên chủ đề, mỗi dòng một chủ đề. Có thể thêm yêu cầu cần đạt sau dấu |. Nếu bỏ trống, hệ thống gợi ý yêu cầu để chỉnh ở bước Ma trận.</p>'+field('Chủ đề | Yêu cầu cần đạt','<textarea id="topics" rows="4" maxlength="6000" placeholder="Ví dụ: Định dạng văn bản&#10;Bảng biểu">'+esc(state.topicText)+'</textarea>',true)+'<label class="field" style="margin-top:12px">Chọn chủ đề từ kho bài luyện <select id="bank-topic"><option value="">Chọn nguồn phù hợp với môn và lớp</option>'+pickTopics().map(t=>'<option value="'+esc(t)+'">'+esc(t)+' — '+esc(bankTopicNote(t))+'</option>').join('')+'</select><small id="bank-note">'+(!bankReady?'Đang tải kho học liệu.':pickTopics().length?'Chọn để điền chủ đề; yêu cầu cần đạt có thể được gợi ý.':'Kho chưa có nội dung lớp/môn này. Có thể nhập câu hoặc dùng AI.')+'</small></label>'+field('Ngữ liệu (tùy chọn)',txt('source',m.source,'rows="5" maxlength="12000" placeholder="Dán đoạn bài học hoặc tóm tắt nội dung. Không nhập dữ liệu cá nhân."'),true)+'</section><section class="panel"><h3>3. Cấu trúc câu hỏi</h3><p class="muted">Chọn tổng số câu và tổng điểm cho mỗi dạng, sau đó điều chỉnh từng dòng ma trận.</p><div class="type-grid"><span class="type-head">Dạng câu hỏi</span><span class="type-head">Số câu</span><span class="type-head">Điểm</span>'+Object.entries(TYPES).map(([k,v])=>'<span>'+v+'</span><input aria-label="Số câu '+v+'" type="number" min="0" max="80" data-config="'+k+':count" value="'+esc(state.config[k].count)+'"><input aria-label="Điểm '+v+'" inputmode="decimal" data-config="'+k+':points" value="'+esc(state.config[k].points/100)+'">').join('')+'</div><h4>Tỷ lệ số câu theo mức (gợi ý)</h4><div class="grid three" style="margin-top:12px">'+state.weights.map((v,i)=>field('<span data-weight-label="'+i+'">'+levelName(m.grade,i+1)+' (%)</span>','<input type="number" min="0" max="100" data-weight="'+i+'" value="'+esc(v)+'">')).join('')+'</div><div id="setup-status" class="callout" role="status" aria-live="polite"></div><div class="actions"><button id="auto">Tạo ma trận tự động →</button><button id="auto-score" class="secondary">Chia tự động 10 điểm</button><button id="existing-matrix" class="secondary">Nhập ma trận có sẵn</button><button id="sample-it" class="quiet">✦ Mẫu Tin học 3</button></div></section>';
 updateSetupStatus();
}
function renderMatrix(){
 const m=state.meta, rows=state.rows;
 root.innerHTML='<section class="panel"><h3>Ma trận có thể chỉnh sửa</h3><p class="muted">Mỗi dòng gồm một chủ đề, yêu cầu cần đạt, mức độ, dạng câu, số câu và tổng điểm của dòng. Điểm từng câu được phân chính xác đến 0,01.</p><div class="table-wrap" tabindex="0" aria-label="Bảng ma trận chỉnh sửa"><table class="matrix-table"><thead><tr><th>Chủ đề</th><th>Yêu cầu cần đạt</th><th>Mức</th><th>Dạng</th><th>Số câu</th><th>Điểm</th><th></th></tr></thead><tbody>'+rows.map((r,i)=>'<tr><td data-label="Chủ đề"><input class="topic" aria-label="Chủ đề dòng '+(i+1)+'" data-row="'+i+':topic" value="'+esc(r.topic)+'"></td><td data-label="Yêu cầu cần đạt"><textarea aria-label="Yêu cầu dòng '+(i+1)+'" data-row="'+i+':objective">'+esc(r.objective)+'</textarea></td><td data-label="Mức độ"><select class="level-select" aria-label="Mức độ dòng '+(i+1)+'" data-row="'+i+':level">'+options([1,2,3].map(l=>[l,levelName(m.grade,l)]),r.level)+'</select></td><td data-label="Dạng câu"><select class="type-select" aria-label="Dạng câu dòng '+(i+1)+'" data-row="'+i+':type">'+options(Object.entries({mcq:'TN chọn 1',tf:'Đúng/Sai',short:'Trả lời ngắn',essay:'Tự luận'}),r.type)+'</select></td><td data-label="Số câu"><input aria-label="Số câu dòng '+(i+1)+'" class="count" data-row="'+i+':count" type="number" min="1" max="80" value="'+esc(r.count)+'"></td><td data-label="Điểm"><input aria-label="Điểm dòng '+(i+1)+'" class="score" data-row="'+i+':points" inputmode="decimal" value="'+esc(r.points/100)+'"></td><td data-label="Thao tác"><button class="quiet danger" data-remove="'+i+'" aria-label="Xóa dòng '+(i+1)+'">×</button></td></tr>').join('')+'</tbody></table></div><div class="actions"><button id="add-row" class="secondary">+ Thêm dòng</button><button id="matrix-download" class="quiet">↓ Ma trận JSON</button><button id="matrix-word" class="quiet">↓ Word ma trận</button></div><div class="callout" id="matrix-status"></div></section><section class="panel"><h3>Dùng ma trận của tổ chuyên môn</h3><p class="muted">Tải JSON đã xuất từ công cụ hoặc dán mảng dòng. Hoặc dán 6 cột từ Excel theo thứ tự: Chủ đề, Yêu cầu cần đạt, Mức, Dạng, Số câu, Điểm.</p><details><summary>Định dạng nhập ma trận</summary><pre style="white-space:pre-wrap;font-size:12px">'+esc(JSON.stringify([{id:'r1',topic:'Chủ đề A',objective:'Yêu cầu cần đạt',level:1,type:'mcq',count:10,points:1000}],null,2))+'</pre><p class="hint">points là đơn vị 1/100 điểm; 1000 = 10 điểm.</p></details><label class="field">Ma trận JSON hoặc 6 cột Excel<textarea id="matrix-json" rows="4" placeholder="Dán ma trận JSON ở đây"></textarea></label><div class="actions"><button id="matrix-import" class="secondary">Nhập và kiểm tra ma trận</button></div></section><div class="actions"><button data-step="0" class="quiet">← Thiết lập</button><span class="spacer"></span><button id="confirm-matrix">Chốt ma trận & tiếp tục →</button></div>';
 matrixStatus();
}
function matrixStatus(){
 if(!$('matrix-status'))return;
 try{validateMatrix(state.rows);$('matrix-status').textContent='✓ '+totals(state.rows).count+' câu · đúng 10 điểm. Tiếp tục khi đã rà soát yêu cầu cần đạt.';$('matrix-status').className='callout';}
 catch(e){$('matrix-status').textContent=e.message;$('matrix-status').className='callout warning';}
}
function validQuestionCount(){
 const slots=slotsFor(state.rows);
 return slots.filter(s=>{const q=state.questions.find(x=>x.id===s.id);return q?.prompt?.trim()&&q?.explanation?.trim();}).length;
}
function qeditor(q,s,i){
 const qfield=(k,v,area=true)=>area?'<textarea data-q="'+i+':'+k+'" maxlength="2000">'+esc(v)+'</textarea>':'<input data-q="'+i+':'+k+'" value="'+esc(v)+'" maxlength="500">';
 let response='';
 if(s.type==='mcq'||s.type==='tf'){
  const n=s.type==='tf'?4:q.options.length;
  response='<div class="optiongrid">'+Array.from({length:n},(_,j)=>field((s.type==='mcq'?'ABCD':'abcd')[j]+'. '+(s.type==='mcq'?'Phương án':'Nhận định'),qfield('option-'+j,q.options[j],false)+(s.type==='tf'?'<select aria-label="Đúng sai ý '+(j+1)+'" data-q="'+i+':tf-'+j+'">'+options([['','Chọn đúng/sai'],['true','Đúng'],['false','Sai']],String(q.answer?.[j]??''))+'</select>':''))).join('')+'</div>';
  if(s.type==='mcq')response+=field('Đáp án đúng','<select data-q="'+i+':answer">'+options([['','Chọn đáp án'],...Array.from({length:n},(_,j)=>[j,'ABCD'[j]])],q.answer)+'</select>')+(n===3?'<button class="quiet" data-add-option="'+i+'">+ Thêm lựa chọn D</button>':'');
 }else response+=field('Đáp án mẫu',qfield('answer',q.answer));
 if(s.type==='essay')response+=field('Tiêu chí chấm (mỗi dòng: tiêu chí | điểm)',qfield('rubricText',q.rubricText??(q.rubric||[]).map(r=>r.criterion+' | '+r.points/100).join('\n')));
 return '<article class="qcard"><header><h4>Câu ở ô '+esc(s.id)+' · '+esc(s.topic)+'</h4><span class="pill">'+levelName(state.meta.grade,s.level)+' · '+money(s.points)+' đ</span></header><p class="origin">'+esc(q.origin||'Tự biên soạn')+'</p>'+field('Nội dung câu hỏi',qfield('prompt',q.prompt))+response+field('Giải thích / hướng dẫn chấm',qfield('explanation',q.explanation))+'</article>';
}
function renderQuestions(){
 const slots=slotsFor(state.rows);
 const bankMatch=fromBank(state.rows,bank,state.meta.grade,state.meta.subject);
 const available=slots.length-Object.values(bankMatch.shortages).reduce((a,b)=>a+b,0), n=validQuestionCount();
 root.innerHTML='<section class="panel"><h3>Tạo đề từ ma trận đã chốt</h3><p class="muted">'+slots.length+' ô câu hỏi · '+available+' câu có sẵn khớp lớp, môn, chủ đề, mức và dạng trong kho thử nghiệm.</p><div class="actions"><button id="use-bank">Lấy câu từ kho ('+available+'/'+slots.length+')</button><button id="empty-questions" class="secondary">Viết câu thủ công</button></div><div class="callout warning">Kho câu hỏi tự luyện chưa được thẩm định để dùng làm đề chính thức; mức độ từ kho công khai chỉ là gợi ý. Nếu thiếu câu, công cụ để ô trống, không tự bịa.</div></section><section class="panel"><h3>Soạn câu mới bằng AI</h3><p class="muted">Sao chép yêu cầu có ma trận và ngữ liệu, dùng công cụ AI anh/chị có quyền sử dụng, rồi dán JSON vào đây. Không tự gửi ngữ liệu sang dịch vụ ngoài.</p><div class="actions"><button id="copy-prompt" class="secondary">Sao chép prompt AI</button><button id="download-prompt" class="quiet">↓ Tải prompt TXT</button></div><details '+(aiEnabled?'open':'')+' style="margin:15px 0"><summary>AI trực tiếp · '+(aiEnabled?'đã được quản trị cấu hình':'chưa cấu hình máy chủ')+'</summary><p class="muted">Kênh OpenAI tùy chọn, chỉ dành cho giáo viên có mã truy cập; giới hạn tối đa 40 câu/lượt và ngân sách máy chủ. Không lưu mã.</p><label class="field">Mã giáo viên<input id="ai-token" type="password" autocomplete="off" maxlength="200" '+(!aiEnabled?'disabled':'')+'></label><label class="check" style="margin:12px 0"><input id="ai-consent" type="checkbox" '+(!aiEnabled?'disabled':'')+'>Tôi xác nhận không có dữ liệu cá nhân, được phép gửi ngữ liệu đến OpenAI và hiểu lần tạo có thể phát sinh phí API.</label><button id="generate-ai" '+(!aiEnabled?'disabled':'')+'>Tạo câu bằng AI</button></details><label class="field">JSON câu hỏi<textarea id="questions-json" rows="5" placeholder="JSON gồm danh sách questions"></textarea></label><div class="actions"><button id="import-questions" class="secondary">Nhập & kiểm tra câu hỏi</button></div></section><section class="panel"><h3>Biên tập câu hỏi <span class="pill">'+n+'/'+slots.length+' có nội dung</span></h3><p class="muted">Giáo viên cần tự giải, kiểm tra mức độ, nguồn và đáp án. Không dùng câu chưa kiểm chứng.</p>'+state.questions.map((q,i)=>qeditor(q,slots[i],i)).join('')+'</section><div class="actions"><button data-step="1" class="quiet">← Ma trận</button><span class="spacer"></span><button id="review">Kiểm tra & xem đề →</button></div>';
}
function paper(qs){
 let type='';
 return '<div class="paper"><h4>'+esc(state.meta.school||'TỔ CHUYÊN MÔN')+'</h4><h3>'+esc(state.meta.title.toUpperCase())+'</h3><p style="text-align:center">Môn '+esc(state.meta.subject)+' · Lớp '+state.meta.grade+' · '+state.meta.minutes+' phút</p><p>Họ tên: .............................................. Lớp: ..........</p>'+(!reviewed?'<p style="text-align:center"><strong>DỰ THẢO</strong></p>':'')+qs.map(q=>{
  const h=type!==q.type?'<h4>'+esc(TYPES[type=q.type].toUpperCase())+'</h4>':'';
  return h+'<div class="q"><p><strong>Câu '+q.number+' ('+money(q.points)+' điểm).</strong> '+esc(q.prompt)+'</p><div class="answers">'+q.options.map((o,i)=>'<p>'+('mcq'===q.type?'ABCD':'abcd')[i]+'. '+esc(o)+(q.type==='tf'?' &nbsp; □ Đúng &nbsp; □ Sai':'')+'</p>').join('')+'</div>'+(['essay','short'].includes(q.type)?'<div class="line"></div>'+(q.type==='essay'?'<div class="line"></div>':''):'')+'</div>';
 }).join('')+'<p class="end">— HẾT —</p></div>';
}
function renderExport(){
 const qs=numberedQuestions(currentQs());
 root.innerHTML='<section class="panel"><h3>Kiểm tra kỹ thuật</h3><p class="muted">✓ '+qs.length+' câu đủ nội dung, khớp ma trận, không trùng nguyên văn, có đáp án và hướng dẫn chấm. Tổng 10 điểm. Đây không phải chứng nhận chính xác về sư phạm.</p><label class="check"><input type="checkbox" id="teacher-review" '+(reviewed?'checked':'')+'>Tôi đã tự giải từng câu, rà soát đáp án, mức độ, điểm, ngữ liệu và hướng dẫn của đơn vị trước khi sử dụng.</label><div class="export-grid">'+[['exam','Đề học sinh','Không chứa đáp án'],['key','Đáp án & chấm','Tách riêng dành cho giáo viên'],['matrix','Ma trận đề','Số câu và phân bố điểm'],['spec','Bản đặc tả','Yêu cầu cần đạt, câu và nguồn']].map(([k,title,sub])=>'<button data-doc="'+k+'">↓ '+title+'<small>DOCX · '+sub+'</small></button>').join('')+'</div><p class="hint" id="export-state">'+(reviewed?'Các bản học sinh và đáp án đã bỏ nhãn dự thảo theo xác nhận của giáo viên.':'Chưa xác nhận rà soát: xuất Word có nhãn DỰ THẢO.')+'</p><div class="actions"><button id="print" class="quiet">In / lưu PDF đề học sinh</button><button data-step="2" class="quiet">← Sửa câu hỏi</button></div></section><section class="panel"><h3>Bản xem trước đề học sinh</h3><p class="muted">Đáp án được tách khỏi bản này. Word A4 tự ngắt trang theo nội dung.</p><div id="paper-preview">'+paper(qs)+'</div></section><details class="panel"><summary>Đáp án giáo viên (chỉ hiện tại đây)</summary><ol>'+qs.map(q=>'<li><strong>'+esc(keyText(q))+'</strong> — '+esc(q.explanation)+'</li>').join('')+'</ol></details>';
}
function render({scroll=false}={}){
 renderSteps();updateSummary();
 const [name,sub,title,description]=stages[step];
 $('page-eyebrow').textContent=String(step+1).padStart(2,'0')+' — '+name.toUpperCase();$('page-title').textContent=title;$('page-description').textContent=description;
 [renderSetup,renderMatrix,renderQuestions,renderExport][step]();
 if(scroll){window.scrollTo({top:0,behavior:'instant'});$('page-title').setAttribute('tabindex','-1');$('page-title').focus({preventScroll:true});}
}
function go(i){
 if(busy)return;
 if(i===1&&!state.rows.length){warn('Hãy tạo hoặc nhập ma trận trước.');return;}
 if(i>=2&&!locked()){warn('Hãy chốt ma trận trước.');return;}
 if(i===3&&!canReview()){warn('Cần hoàn tất toàn bộ câu hỏi và kiểm tra lại.');return;}
 step=i;msg('');render({scroll:true});
}
function replaceQuestions(qs){state.questions=qs;reviewed=false;render();}
function replaceOK(){return !state.questions.some(q=>q.prompt?.trim())||confirm('Thao tác này thay phần câu hỏi đang có. Tiếp tục?');}
function download(data,name,type){
 const blob=data instanceof Blob?data:new Blob([data],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function asJson(value,name){download(JSON.stringify(value,null,2),name,'application/json');}
function exportWord(k){const label={exam:'De_hoc_sinh',key:'Dap_an',matrix:'Ma_tran',spec:'Ban_dac_ta'};download(docx(state.meta,state.rows,state.questions,k,reviewed),label[k]+'_Lop_'+state.meta.grade+'.docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document');msg('Đã tạo file Word '+label[k]+'.');}
function useSample(grade=5){
 if(busy)return;if(!replaceOK())return;
 state=defaults();if(grade===3){state.meta.grade=3;state.meta.subject='Tin học';state.meta.title='Đề ôn tập môn Tin học';state.meta.kind='practice';state.topicText='Thông tin và thiết bị | Nhận biết thiết bị, hiểu thông tin và vận dụng để quyết định phù hợp.';}approved='';reviewed=false;state.rows=autoMatrix(splitLines(state.topicText),state.config,state.weights);
 approved=fingerprint();state.questions=fromBank(state.rows,bank,state.meta.grade,state.meta.subject).questions;
 go(2);msg('Đã nạp bộ mẫu 10 câu '+state.meta.subject+' '+state.meta.grade+', ma trận 4–3–3. Hãy kiểm tra đáp án trước khi xuất.');
}
function validateImportedMatrix(value){
 const raw=Array.isArray(value)?value:value?.rows;
 validateMatrix(raw);return raw.map(r=>({id:r.id,topic:r.topic,objective:r.objective,level:r.level,type:r.type,count:r.count,points:r.points}));
}
function cleanQuestionData(q,s){
 if(!q||q.id!==s.id||q.rowId!==s.rowId)throw Error('Câu hỏi không khớp ô ma trận.');
 const b=blankQuestion(s),str=(v,max)=>typeof v==='string'&&v.length<=max?v:'';
 return {...b,prompt:str(q.prompt,1800),explanation:str(q.explanation,2000),origin:str(q.origin,250)||b.origin,options:s.type==='tf'?Array.from({length:4},(_,i)=>str(q.options?.[i],500)):s.type==='mcq'&&Array.isArray(q.options)&&[3,4].includes(q.options.length)?q.options.map(x=>str(x,500)):b.options,answer:s.type==='tf'?Array.from({length:4},(_,i)=>typeof q.answer?.[i]==='boolean'?q.answer[i]:''):s.type==='mcq'?Number.isInteger(q.answer)&&q.answer>=0&&q.answer<=3?q.answer:'':str(q.answer,2000),rubric:Array.isArray(q.rubric)?q.rubric.slice(0,12).map(r=>({criterion:str(r?.criterion,500),points:r?.points})):[],rubricText:typeof q.rubricText==='string'?str(q.rubricText,5000):undefined};
}
$('sample').addEventListener('click',()=>useSample(5));
$('save').addEventListener('click',()=>{if(busy)return;asJson({...state,approved:locked()?approved:''},'Ho_so_de_thi.json');msg('Đã lưu hồ sơ vào file riêng. File chứa đáp án, chỉ chia sẻ với giáo viên.');});
$('reset').addEventListener('click',()=>{if(!busy&&confirm('Tạo hồ sơ mới? Hãy tải JSON trước nếu cần giữ đề hiện tại.')){state=defaults();approved='';reviewed=false;step=0;msg('');render();}});
$('load').addEventListener('change',async e=>{
 const file=e.target.files[0];e.target.value='';if(!file||busy)return;
 try{if(file.size>1500000)throw Error('Hồ sơ quá lớn.');const s=JSON.parse(await file.text());if(s.version!==1)throw Error('Phiên bản hồ sơ không hợp lệ.');validateMeta(s.meta);
 if(!Array.isArray(s.rows)||s.rows.length>80)throw Error('Hồ sơ ma trận không hợp lệ.');
 const rows=s.rows.map((r,i)=>{
  if(!r||typeof r.id!=='string'||!/^r[\w-]+$/.test(r.id)||r.id.length>45||!Object.hasOwn(TYPES,r.type))throw Error('Dòng ma trận không hợp lệ.');
  return {id:r.id,topic:typeof r.topic==='string'?r.topic.slice(0,160):'',objective:typeof r.objective==='string'?r.objective.slice(0,350):'',level:[1,2,3].includes(r.level)?r.level:1,type:r.type,count:Number.isInteger(r.count)&&r.count>=0&&r.count<=80?r.count:0,points:Number.isInteger(r.points)&&r.points>=0&&r.points<=1000?r.points:0};
 });
 if(new Set(rows.map(r=>r.id)).size!==rows.length)throw Error('Mã dòng trùng.');
 let matrixValid=true;try{validateMatrix(rows);}catch{matrixValid=false;}
 const next=defaults();next.meta=Object.fromEntries(Object.keys(next.meta).map(k=>[k,s.meta[k]]));next.topicText=typeof s.topicText==='string'?s.topicText.slice(0,6000):'';next.rows=rows;
 if(s.config&&Object.keys(TYPES).every(k=>s.config[k]&&Number.isInteger(s.config[k].count)&&s.config[k].count>=0&&s.config[k].count<=80&&Number.isInteger(s.config[k].points)&&s.config[k].points>=0&&s.config[k].points<=1000))next.config=Object.fromEntries(Object.keys(TYPES).map(k=>[k,{count:s.config[k].count,points:s.config[k].points}]));
 if(Array.isArray(s.weights)&&s.weights.length===3&&s.weights.every(x=>Number.isInteger(x)&&x>=0&&x<=100))next.weights=s.weights.slice();
 if(matrixValid){const slots=slotsFor(rows);if(Array.isArray(s.questions)&&s.questions.length){if(s.questions.length!==slots.length)throw Error('Hồ sơ có số câu không khớp.');next.questions=slots.map((slot,i)=>cleanQuestionData(s.questions[i],slot));}}
 if(!replaceOK())return;state=next;approved=matrixValid&&s.approved===fingerprint()?fingerprint():'';reviewed=false;
 if(locked()&&!state.questions.length)state.questions=slotsFor(rows).map(blankQuestion);
 step=locked()?2:rows.length?1:0;msg('Đã mở hồ sơ. Xác nhận rà soát cần thực hiện lại.');render();
 }catch(err){warn(err.message);}
});
$('steps').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b)go(+b.dataset.step);});
root.addEventListener('input',e=>{
 const el=e.target;
 if(busy)return;
 if(el.dataset.meta){const k=el.dataset.meta,oldSubject=state.meta.subject,oldKind=state.meta.kind;
  const defaultTitle=(oldKind==='practice'?'Đề ôn tập môn ':'Đề kiểm tra môn ')+oldSubject;
  state.meta[k]=['grade','minutes'].includes(k)?Number(el.value):el.value;
  if((k==='grade'||k==='subject')&&state.topicText===defaults().topicText&&(state.meta.grade!==5||state.meta.subject!=='Toán')){state.topicText='';const input=$('topics');if(input)input.value='';}
  if((k==='kind'||k==='subject')&&state.meta.title===defaultTitle){state.meta.title=(state.meta.kind==='practice'?'Đề ôn tập môn ':'Đề kiểm tra môn ')+state.meta.subject;const title=root.querySelector('[data-meta="title"]');if(title)title.value=state.meta.title;}
  markEdit();}
 if(el.id==='topics'){state.topicText=el.value;reviewed=false;updateSummary();}
 if(el.dataset.config){const [k,f]=el.dataset.config.split(':');state.config[k][f]=f==='points'?(el.value.trim()===''?0:cents(el.value)):Number(el.value);updateSummary();}
 if(el.dataset.weight!==undefined){state.weights[+el.dataset.weight]=Number(el.value);updateSummary();}
 if(el.dataset.row){const [i,k]=el.dataset.row.split(':');state.rows[i][k]=k==='points'?cents(el.value):['count','level'].includes(k)?Number(el.value):el.value;markEdit();matrixStatus();}
 if(el.dataset.q){const [i,k]=el.dataset.q.split(':');const q=state.questions[i];if(!q)return;
  if(k.startsWith('option-'))q.options[+k.split('-')[1]]=el.value;
  else if(k.startsWith('tf-'))q.answer[+k.split('-')[1]]=el.value===''?'':el.value==='true';
  else if(k==='answer'&&slotsFor(state.rows)[i].type==='mcq')q.answer=el.value===''?'':Number(el.value);
  else if(k==='rubricText'){q.rubricText=el.value;q.rubric=el.value.split('\n').filter(s=>s.trim()).map(s=>{const at=s.lastIndexOf('|');return {criterion:at<0?s:s.slice(0,at).trim(),points:at<0?NaN:cents(s.slice(at+1))};});}
  else q[k]=el.value;
  reviewed=false;renderSteps();
 }
});
root.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='teacher-review'){reviewed=el.checked;$('paper-preview').innerHTML=paper(numberedQuestions(currentQs()));$('export-state').textContent=reviewed?'Đã xác nhận rà soát.':'Chưa xác nhận rà soát: xuất Word có nhãn DỰ THẢO.';updateSummary();}
 if(el.id==='bank-topic'&&el.value){state.topicText=el.value==='Phân số'?'Phân số | Nhận biết phân số, tính toán và giải bài toán.':el.value;$('topics').value=state.topicText;reviewed=false;updateSummary();}
 if(el.dataset.meta==='grade'||el.dataset.meta==='kind'||el.dataset.meta==='subject'){refreshSetupChoices();}
});
root.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 const id=b.id;
 try{
 if(b.dataset.step!==undefined){go(+b.dataset.step);return;}
 if(b.dataset.remove!==undefined){state.rows.splice(+b.dataset.remove,1);reviewed=false;render();return;}
 if(b.dataset.addOption!==undefined){state.questions[+b.dataset.addOption].options.push('');reviewed=false;render();return;}
 if(b.dataset.doc){exportWord(b.dataset.doc);return;}
 if(id==='sample-it'){useSample(3);return;}
 if(id==='auto-score'){state.config=autoScoreConfig(state.config);for(const t of Object.keys(TYPES))root.querySelector('[data-config="'+t+':points"]').value=state.config[t].points/100;updateSummary();msg('Đã chia tổng 10 điểm theo số câu; có thể chỉnh lại.');return;}
 if(id==='auto'){validateMeta(state.meta);const topics=splitLines(state.topicText);const rows=autoMatrix(topics,state.config,state.weights);if(!replaceOK())return;state.rows=rows;state.questions=[];approved='';reviewed=false;go(1);if(topics.some(t=>!t.objective.trim()))msg('Đã tạo ma trận và gợi ý yêu cầu cần đạt theo mức. Thầy cô chỉnh lại theo chương trình môn trước khi chốt.');return;}
 if(id==='existing-matrix'){validateMeta(state.meta);if(!state.rows.length)state.rows=[{id:'r1',topic:'',objective:'',level:1,type:'mcq',count:10,points:1000}];go(1);return;}
 if(id==='add-row'){state.rows.push({id:'r'+(crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2)),topic:'',objective:'',level:1,type:'mcq',count:1,points:100});reviewed=false;render();return;}
 if(id==='matrix-download'){asJson(validateMatrix(state.rows),'Ma_tran.json');return;}
 if(id==='matrix-word'){exportWord('matrix');return;}
 if(id==='matrix-import'){const rows=validateImportedMatrix(importMatrixText($('matrix-json').value));if(!replaceOK())return;state.rows=rows;state.questions=[];approved='';reviewed=false;render();msg('Ma trận hợp lệ. Hãy xác nhận trước khi tạo đề.');return;}
 if(id==='confirm-matrix'){validateMeta(state.meta);validateMatrix(state.rows);if(!locked()){if(!replaceOK())return;approved=fingerprint();state.questions=slotsFor(state.rows).map(blankQuestion);reviewed=false;}go(2);return;}
 if(id==='use-bank'){if(!replaceOK())return;const {questions,shortages}=fromBank(state.rows,bank,state.meta.grade,state.meta.subject);replaceQuestions(questions);const missing=Object.values(shortages).reduce((a,b)=>a+b,0);msg(missing?'Đã nạp '+(questions.length-missing)+' câu; còn '+missing+' ô thiếu. Hãy bổ sung thủ công hoặc AI.':'Đã nạp đủ '+questions.length+' câu; cần giáo viên kiểm tra.',!!missing);return;}
 if(id==='empty-questions'){if(!replaceOK())return;replaceQuestions(slotsFor(state.rows).map(blankQuestion));return;}
 if(id==='copy-prompt'){const p=promptFor(state.meta,state.rows);try{await navigator.clipboard.writeText(p);msg('Đã sao chép prompt. Chỉ dùng AI được phép xử lý nội dung này.');}catch{download(p,'Prompt_tao_de.txt','text/plain;charset=utf-8');msg('Đã tải prompt TXT để dùng với AI.');}return;}
 if(id==='download-prompt'){download(promptFor(state.meta,state.rows),'Prompt_tao_de.txt','text/plain;charset=utf-8');return;}
 if(id==='import-questions'){const qs=readQuestions(JSON.parse($('questions-json').value),state.rows);if(!replaceOK())return;replaceQuestions(qs);msg('Đã nhập đủ '+qs.length+' câu và kiểm tra cấu trúc. Giáo viên cần tự rà soát kiến thức.');return;}
 if(id==='generate-ai'){
  if(!aiEnabled||!$('ai-consent').checked||!$('ai-token').value)throw Error('Cần mã giáo viên và xác nhận gửi dữ liệu.');
  if(totals(state.rows).count>40)throw Error('Tối đa 40 câu/lượt AI. Hãy dùng prompt/import hoặc chia đề.');
  if(!replaceOK())return;
  const token=$('ai-token').value;$('ai-token').value='';busy=true;root.inert=true;b.disabled=true;$('sample').disabled=true;$('reset').disabled=true;$('save').disabled=true;$('load').disabled=true;renderSteps();msg('Đang tạo bản dự thảo AI. Không rời trang.');
  try{
   const res=await fetch('/api/exam/generate',{method:'POST',headers:{'Content-Type':'application/json','x-school-client':'1','x-exam-access':token},body:JSON.stringify({meta:{...state.meta,school:''},rows:state.rows,consent:true})});
   const value=await res.json();if(!res.ok)throw Error(value.message||'AI chưa tạo được đề.');
   const qs=readQuestions(value.questions,state.rows);busy=false;replaceQuestions(qs);msg('Đã tạo '+qs.length+' câu. Cần giáo viên rà soát.');
  }finally{busy=false;root.inert=false;$('sample').disabled=false;$('reset').disabled=false;$('save').disabled=false;$('load').disabled=false;renderSteps();if(document.contains(b))b.disabled=false;}return;
 }
 if(id==='review'){currentQs();go(3);return;}
 if(id==='print'){let printable=$('print-area');if(!printable){printable=document.createElement('div');printable.id='print-area';document.body.append(printable);}printable.innerHTML=paper(numberedQuestions(currentQs()));window.print();return;}
 }catch(err){warn(err instanceof SyntaxError?'JSON không đúng định dạng. Hãy kiểm tra dấu ngoặc, dấu phẩy và trường dữ liệu.':err.message);}
});
render();
fetch('./learning-bank.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(v=>{if(Array.isArray(v))bank=[...pilotBank,...v];bankReady=true;if(step===0)refreshSetupChoices();}).catch(()=>{bankReady=true;if(step===0)refreshSetupChoices();});
fetch('/api/exam/status',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{aiEnabled=v?.enabled===true;if(step===2&&!state.questions.some(q=>q.prompt?.trim()))renderQuestions();}).catch(()=>{});
