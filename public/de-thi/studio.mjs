import {TYPES,levelName,normalize,money,cents,autoMatrix,validateMeta,validateMatrix,totals,slotsFor,blankQuestion,fromBank,readQuestions,promptFor,numberedQuestions,keyText,splitLines,importMatrixText,autoScoreConfig,unequalScoreNote,questionHasWork,missingSlots,mergeMissingQuestions} from './core.mjs';
import {pilotBank} from './bank.mjs';
import {topicCatalog} from './topic-catalog.mjs';
import {docx} from './docx.mjs';
const $=id=>document.getElementById(id), root=$('workspace');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const options=(values,selected)=>values.map(([v,label])=>'<option value="'+esc(v)+'"'+(String(v)===String(selected)?' selected':'')+'>'+esc(label)+'</option>').join('');
const field=(label,html,wide=false)=>'<label class="field'+(wide?' wide':'')+'">'+label+html+'</label>';
const input=(key,val,type='text',attrs='')=>'<input data-meta="'+key+'" value="'+esc(val)+'" type="'+type+'" '+attrs+'>';
const txt=(key,val,attrs='')=>'<textarea data-meta="'+key+'" '+attrs+'>'+esc(val)+'</textarea>';
const stages=[['Thiết lập','Môn, lớp, nội dung','Bắt đầu từ nội dung','Xác định đúng mục tiêu, phạm vi và hình thức trước khi lập ma trận.'],['Ma trận','Chốt số câu & điểm','Xây ma trận đề','Tùy chỉnh chủ đề, mức độ và dạng câu. Tổng điểm phải bằng 10.'],['Câu hỏi','Tạo đề & biên tập','Tạo và rà soát câu hỏi','Chọn câu từ kho hoặc nhập từ AI. Kiểm tra từng đáp án, giữ đúng cấu trúc ma trận.'],['Xuất đề','Word & hướng dẫn chấm','Hoàn thiện bộ tài liệu','Xem bản học sinh trước, rồi xuất riêng đáp án, ma trận và bản đặc tả.']];
let bank=[...pilotBank],bankReady=false,bankLoadError=false,aiEnabled=false,step=0,approved='',scoreAccepted='',reviewed=false,busy=false;
let state;
const defaults=()=>({version:1,meta:{grade:5,subject:'Toán',kind:'exam',title:'Đề kiểm tra môn Toán',school:'',minutes:40,source:''},topicMode:'auto',topicScope:'5|toán',topicText:'Phân số | Nhận biết phân số, thực hiện phép tính và giải bài toán liên quan.',config:{mcq:{count:10,points:1000},tf:{count:0,points:0},short:{count:0,points:0},essay:{count:0,points:0}},weights:[40,30,30],rows:[],questions:[]});
state=defaults();
const fingerprint=()=>JSON.stringify([state.meta.grade,state.meta.subject,state.meta.kind,state.meta.source,state.rows]);
function needsScoreReview(){try{return !!unequalScoreNote(state.rows);}catch{return false;}}
function locked(){return !!approved&&approved===fingerprint()&&(!needsScoreReview()||scoreAccepted===approved);}
function canRestoreMatrix(){return !!approved&&approved!==fingerprint()&&state.questions.length>0;}
function restoreMatrix(){
 if(!canRestoreMatrix())return;
 const [grade,subject,kind,source,rows]=JSON.parse(approved);
 validateMatrix(rows);
 const meta={...state.meta,grade,subject,kind,source};
 const titleFor=(k,s)=>(k==='practice'?'Đề ôn tập môn ':'Đề kiểm tra môn ')+s;
 if(state.meta.title===titleFor(state.meta.kind,state.meta.subject))meta.title=titleFor(kind,subject);
 validateMeta(meta);state.meta=meta;state.rows=structuredClone(rows);reviewed=false;go(1);
 msg('Đã khôi phục ma trận đã chốt và giữ nguyên câu hỏi cũ.');
}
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
const topicScope=()=>state.meta.grade+'|'+normalize(state.meta.subject);
const catalogMatch=()=>{
 const group=topicCatalog[state.meta.grade]||{};
 const name=Object.keys(group).find(s=>normalize(s)===normalize(state.meta.subject));
 return name?group[name]:null;
};
const subjectChoices=()=>[...new Set([...Object.keys(topicCatalog[state.meta.grade]||{}),...bank.filter(q=>q.grade===state.meta.grade).map(q=>q.subject),'Toán','Tin học','Tiếng Việt','Ngữ văn','Tiếng Anh','Vật lí','Hóa học','Sinh học','Lịch sử','Địa lí','Công nghệ'])];
function draftObjective(t,entry){
 if(entry?.objectives?.[t])return entry.objectives[t];
 const subject=normalize(state.meta.subject);
 if(subject==='toán')return 'Nhận biết kiến thức về '+t.toLocaleLowerCase('vi')+'; thực hiện bài tập và giải thích cách làm phù hợp với lớp '+state.meta.grade+'.';
 if(subject==='tin học'||subject==='công nghệ')return 'Nêu được khái niệm, nhận diện tình huống và thực hiện thao tác phù hợp với chủ đề “'+t+'”.';
 if(subject==='tiếng việt'||subject==='ngữ văn'||subject==='tiếng anh')return 'Nhận biết nội dung/ngôn ngữ liên quan đến “'+t+'”; đọc, hiểu và vận dụng trong nhiệm vụ phù hợp.';
 return 'Nhận biết, giải thích nội dung chính của “'+t+'” và vận dụng kiến thức vào một tình huống phù hợp.';
}
function setTopics(text,mode='manual'){
 state.topicText=text;state.topicMode=mode;state.topicScope=topicScope();reviewed=false;
 if($('topics'))$('topics').value=text;
 refreshTopicStatus();updateSummary();
}
function suggestTopics(force=false){
 if(!force&&state.topicMode==='manual')return;
 const entry=catalogMatch();
 if(!entry){if(state.topicMode==='auto')setTopics('','auto');return;}
 const topics=entry.topics.slice(0,3);
 setTopics(topics.map(t=>t+' | '+draftObjective(t,entry)).join('\n'),'auto');
}
function refreshTopicStatus(){
 if(step!==0||!$('topic-suggestion'))return;
 const entry=catalogMatch(),select=$('catalog-topic'),previous=select.value,scope=topicScope();
 if(select.dataset.scope!==scope){
  select.innerHTML='<option value="">Chọn bài/chủ đề khác...</option>'+(entry?.topics||[]).map(t=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join('');
  select.dataset.scope=scope;if(entry?.topics?.includes(previous))select.value=previous;
 }
 select.disabled=!entry;$('topic-add').disabled=!entry;$('topic-autofill').disabled=!entry;
 const same=state.topicScope===topicScope();
 let note=entry?('Có '+entry.topics.length+' chủ đề để chọn. '+entry.source+' Gợi ý yêu cầu cần đạt do công cụ soạn; không tự xác định học kỳ hoặc phạm vi đề của trường.'):('Chưa có danh mục đúng lớp/môn này. Nhập chủ đề môn học hoặc dán ngữ liệu; không tự lấy từ lớp khác.');
 if(entry&&state.topicMode==='auto'&&same&&state.topicText)note='✓ Đã tự điền '+splitLines(state.topicText).length+' chủ đề cho '+state.meta.subject+' lớp '+state.meta.grade+'. '+note;
 if(state.topicMode==='manual'&&!same&&state.topicText)note='Nội dung giáo viên đã chỉnh được giữ nguyên khi đổi lớp/môn; kiểm tra lại phạm vi hoặc bấm Điền gợi ý mới. '+note;
 const status=$('topic-suggestion');status.className='callout '+(entry&&same?'':'warning');status.textContent=note;
 const link=$('topic-source-link');link.hidden=!entry?.url;if(entry?.url)link.href=entry.url;
}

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
 refreshTopicStatus();updateSummary();
}
function describeCoverage(rows,existing=[]){
 const {added,preserved,shortages}=fromBank(rows,bank,state.meta.grade,state.meta.subject,existing),n=totals(rows).count,missing=n-added-preserved;
 const lacking=rows.filter(r=>shortages[r.id]);const details=lacking.slice(0,5).map(r=>r.topic+' · '+levelName(state.meta.grade,r.level)+' · '+TYPES[r.type]+': thiếu '+shortages[r.id]).join('; ')+(lacking.length>5?'; và '+(lacking.length-5)+' dòng khác':'');
 const waiting=!bankReady?' Đang tải kho học liệu công khai.':bankLoadError?' Không tải được kho công khai; số hiện tại chỉ từ bộ mẫu.':'';
 return {added,preserved,missing,n,details,waiting};
}
function showBankCoverage(id,rows,existing=[]){
 const box=$(id);if(!box)return;
 try{const v=describeCoverage(rows,existing);
  box.className='callout '+(v.missing?'warning':'');
  box.textContent=(v.n===v.preserved?'Không còn ô trống.':'Kho câu hỏi: '+v.added+'/'+(v.n-v.preserved)+' ô còn trống có câu khớp chính xác.')+(v.preserved?' Giữ '+v.preserved+' ô đã nhập.':'')+(v.missing?' Thiếu '+v.missing+' ô. '+v.details+'. Hãy điều chỉnh phạm vi nếu phù hợp hoặc bổ sung câu mới.':'')+v.waiting;
  return v;
 }catch{box.className='callout warning';box.textContent='Cần ma trận hợp lệ để kiểm tra kho.';}
}
function refreshQuestionCoverage(){
 if(step!==2||!$('use-bank'))return;
 const v=showBankCoverage('question-bank-coverage',state.rows,state.questions);if(!v)return;
 $('use-bank').textContent=v.n===v.preserved?'Không còn ô trống':'Nạp câu còn thiếu từ kho ('+v.added+'/'+(v.n-v.preserved)+')';
 $('use-bank').disabled=v.added===0;
 if($('copy-missing-prompt'))$('copy-missing-prompt').disabled=v.n===v.preserved;
 if($('import-missing-questions'))$('import-missing-questions').disabled=v.n===v.preserved;
}
function updateSetupStatus(){
 const box=$('setup-status');if(step!==0||!box)return;
 try{
  validateMeta(state.meta);const topics=splitLines(state.topicText),rows=autoMatrix(topics,state.config,state.weights),t=totals(rows);showBankCoverage('setup-bank-coverage',rows);
  box.className='callout';box.textContent='✓ Sẵn sàng: '+t.count+' câu · '+money(t.points)+' điểm · tỷ lệ 100%.'+(topics.some(t=>!t.objective.trim())?' Yêu cầu cần đạt sẽ được gợi ý để thầy cô rà soát.':'');
 }catch(e){box.className='callout warning';box.textContent=e.message;if($('setup-bank-coverage'))$('setup-bank-coverage').textContent='Cần cấu trúc hợp lệ để kiểm tra số câu có sẵn.';}
}
function renderSetup(){
 const m=state.meta, choices=subjectChoices();
 root.innerHTML='<section class="panel"><h3>1. Thông tin đề</h3><p class="muted">Lớp 1–12; môn học tùy nhập. Kho có sẵn chỉ là một phần nhỏ, không phải kho đề toàn chương trình.</p><div class="grid">'+field('Khối lớp','<select data-meta="grade">'+options(Array.from({length:12},(_,i)=>[i+1,'Lớp '+(i+1)]),m.grade)+'</select>')+field('Môn học',input('subject',m.subject,'text','maxlength="80" list="subjects"')+'<datalist id="subjects">'+[...new Set([...choices,'Toán','Tin học','Tiếng Việt','Ngữ văn','Tiếng Anh','Vật lí','Hóa học','Sinh học','Lịch sử','Địa lí','Công nghệ'])].map(v=>'<option value="'+esc(v)+'">').join('')+'</datalist>')+field('Loại tài liệu','<select data-meta="kind">'+options([['exam','Đề kiểm tra'],['practice','Đề ôn tập']],m.kind)+'</select>')+field('Thời gian (phút)',input('minutes',m.minutes,'number','min="5" max="180"'))+field('Tiêu đề',input('title',m.title,'text','maxlength="150"'),true)+field('Đơn vị / trường (không bắt buộc)',input('school',m.school,'text','maxlength="150"'),true)+'</div><div id="framework" class="callout">Khung '+(m.grade<=5?'TT 27 – Mức 1/2/3':'TT 22 – Biết, Hiểu, Vận dụng')+'. Tỷ lệ dưới đây là gợi ý chỉnh được, không phải tỷ lệ bắt buộc.</div></section><section class="panel"><h3>2. Chủ đề và yêu cầu cần đạt</h3><p class="muted">Chọn lớp và môn ở mục 1, công cụ tự gợi ý chủ đề và yêu cầu cần đạt. Thầy cô chỉnh từng dòng theo nội dung đã dạy; nếu muốn tự nhập, dùng tên chủ đề | yêu cầu cần đạt.</p>'+field('Chủ đề | Yêu cầu cần đạt','<textarea id="topics" rows="4" maxlength="6000" placeholder="Ví dụ: Định dạng văn bản&#10;Bảng biểu">'+esc(state.topicText)+'</textarea>',true)+'<div id="topic-suggestion" class="callout" role="status" aria-live="polite"></div><a id="topic-source-link" href="#" target="_blank" rel="noopener noreferrer" hidden>Tham khảo tài liệu chương trình ↗</a><div class="actions"><button id="topic-autofill" class="secondary">✦ Điền gợi ý theo lớp/môn</button></div><label class="field">Chọn thêm bài hoặc chủ đề<select id="catalog-topic"></select></label><div class="actions"><button id="topic-add" class="quiet">+ Thêm chủ đề đã chọn</button></div><label class="field" style="margin-top:12px">Chọn chủ đề từ kho bài luyện <select id="bank-topic"><option value="">Chọn nguồn phù hợp với môn và lớp</option>'+pickTopics().map(t=>'<option value="'+esc(t)+'">'+esc(t)+' — '+esc(bankTopicNote(t))+'</option>').join('')+'</select><small id="bank-note">'+(!bankReady?'Đang tải kho học liệu.':pickTopics().length?'Chọn để điền chủ đề; yêu cầu cần đạt có thể được gợi ý.':'Kho chưa có nội dung lớp/môn này. Có thể nhập câu hoặc dùng AI.')+'</small></label>'+field('Ngữ liệu (tùy chọn)',txt('source',m.source,'rows="5" maxlength="12000" placeholder="Dán đoạn bài học hoặc tóm tắt nội dung. Không nhập dữ liệu cá nhân."'),true)+'</section><section class="panel"><h3>3. Cấu trúc câu hỏi</h3><p class="muted">Chọn tổng số câu và tổng điểm cho mỗi dạng, sau đó điều chỉnh từng dòng ma trận.</p><div class="type-grid"><span class="type-head">Dạng câu hỏi</span><span class="type-head">Số câu</span><span class="type-head">Điểm</span>'+Object.entries(TYPES).map(([k,v])=>'<span>'+v+'</span><input aria-label="Số câu '+v+'" type="number" min="0" max="80" data-config="'+k+':count" value="'+esc(state.config[k].count)+'"><input aria-label="Điểm '+v+'" inputmode="decimal" data-config="'+k+':points" value="'+esc(state.config[k].points/100)+'">').join('')+'</div><h4>Tỷ lệ số câu theo mức (gợi ý)</h4><div class="grid three" style="margin-top:12px">'+state.weights.map((v,i)=>field('<span data-weight-label="'+i+'">'+levelName(m.grade,i+1)+' (%)</span>','<input type="number" min="0" max="100" data-weight="'+i+'" value="'+esc(v)+'">')).join('')+'</div><div id="setup-bank-coverage" class="callout" role="status"></div><div id="setup-status" class="callout" role="status" aria-live="polite"></div><div class="actions"><button id="auto">Tạo ma trận tự động →</button><button id="auto-score" class="secondary">Chia tự động 10 điểm</button><button id="existing-matrix" class="secondary">Nhập ma trận có sẵn</button><button id="sample-it" class="quiet">✦ Mẫu Tin học 3</button></div></section>';
 refreshTopicStatus();updateSetupStatus();
}
function renderMatrix(){
 const m=state.meta, rows=state.rows;
 root.innerHTML='<section class="panel"><h3>Ma trận có thể chỉnh sửa</h3><p class="muted">Mỗi dòng gồm một chủ đề, yêu cầu cần đạt, mức độ, dạng câu, số câu và tổng điểm của dòng. Điểm từng câu được phân chính xác đến 0,01. Nếu cùng dạng có điểm khác nhau, hãy kiểm tra và xác nhận phân bố trước khi chốt.</p><div class="table-wrap" tabindex="0" aria-label="Bảng ma trận chỉnh sửa"><table class="matrix-table"><thead><tr><th>Chủ đề</th><th>Yêu cầu cần đạt</th><th>Mức</th><th>Dạng</th><th>Số câu</th><th>Điểm</th><th></th></tr></thead><tbody>'+rows.map((r,i)=>'<tr><td data-label="Chủ đề"><input class="topic" aria-label="Chủ đề dòng '+(i+1)+'" data-row="'+i+':topic" value="'+esc(r.topic)+'"></td><td data-label="Yêu cầu cần đạt"><textarea aria-label="Yêu cầu dòng '+(i+1)+'" data-row="'+i+':objective">'+esc(r.objective)+'</textarea></td><td data-label="Mức độ"><select class="level-select" aria-label="Mức độ dòng '+(i+1)+'" data-row="'+i+':level">'+options([1,2,3].map(l=>[l,levelName(m.grade,l)]),r.level)+'</select></td><td data-label="Dạng câu"><select class="type-select" aria-label="Dạng câu dòng '+(i+1)+'" data-row="'+i+':type">'+options(Object.entries({mcq:'TN chọn 1',tf:'Đúng/Sai',short:'Trả lời ngắn',essay:'Tự luận'}),r.type)+'</select></td><td data-label="Số câu"><input aria-label="Số câu dòng '+(i+1)+'" class="count" data-row="'+i+':count" type="number" min="1" max="80" value="'+esc(r.count)+'"></td><td data-label="Điểm"><input aria-label="Điểm dòng '+(i+1)+'" class="score" data-row="'+i+':points" inputmode="decimal" value="'+esc(r.points/100)+'"></td><td data-label="Thao tác"><button class="quiet danger" data-remove="'+i+'" aria-label="Xóa dòng '+(i+1)+'">×</button></td></tr>').join('')+'</tbody></table></div><div class="actions"><button id="add-row" class="secondary">+ Thêm dòng</button><button id="matrix-download" class="quiet">↓ Ma trận JSON</button><button id="matrix-word" class="quiet">↓ Word ma trận</button></div><div class="callout" id="matrix-status" role="status"></div><div id="matrix-bank-coverage" class="callout" role="status"></div><div id="score-review"></div><div id="restore-area"></div></section><section class="panel"><h3>Dùng ma trận của tổ chuyên môn</h3><p class="muted">Tải JSON đã xuất từ công cụ hoặc dán mảng dòng. Hoặc dán 6 cột từ Excel theo thứ tự: Chủ đề, Yêu cầu cần đạt, Mức, Dạng, Số câu, Điểm.</p><details><summary>Định dạng nhập ma trận</summary><pre style="white-space:pre-wrap;font-size:12px">'+esc(JSON.stringify([{id:'r1',topic:'Chủ đề A',objective:'Yêu cầu cần đạt',level:1,type:'mcq',count:10,points:1000}],null,2))+'</pre><p class="hint">points là đơn vị 1/100 điểm; 1000 = 10 điểm.</p></details><label class="field">Ma trận JSON hoặc 6 cột Excel<textarea id="matrix-json" rows="4" placeholder="Dán ma trận JSON ở đây"></textarea></label><div class="actions"><button id="matrix-import" class="secondary">Nhập và kiểm tra ma trận</button></div></section><div class="actions"><button data-step="0" class="quiet">← Thiết lập</button><span class="spacer"></span><button id="confirm-matrix">Chốt ma trận & tiếp tục →</button></div>';
 matrixStatus();
}
function matrixStatus(){
 if(!$('matrix-status'))return;
 try{validateMatrix(state.rows);showBankCoverage('matrix-bank-coverage',state.rows);$('matrix-status').textContent='✓ '+totals(state.rows).count+' câu · đúng 10 điểm. Tiếp tục khi đã rà soát yêu cầu cần đạt.';$('matrix-status').className='callout';
  const note=unequalScoreNote(state.rows);
  $('score-review').innerHTML=note?'<div class="callout warning" role="status">'+esc(note)+'<p>Ví dụ 30 câu trắc nghiệm có thể gồm câu 0,33 đ và 0,34 đ. Nếu muốn điểm bằng nhau đến 0,01, hãy điều chỉnh số câu/tổng điểm (ví dụ 40 câu × 0,25 đ).</p><label class="check"><input id="score-ack" type="checkbox" '+(scoreAccepted===fingerprint()?'checked':'')+'>Tôi chấp nhận điểm khác nhau trong cùng dạng và sẽ chấm theo từng câu.</label></div>':'';
 }catch(e){$('matrix-status').textContent=e.message;$('matrix-status').className='callout warning';$('score-review').innerHTML='';showBankCoverage('matrix-bank-coverage',state.rows);}
 $('restore-area').innerHTML=canRestoreMatrix()?'<div class="callout warning">Ma trận hoặc phạm vi đã đổi; câu hỏi cũ vẫn được giữ. Chốt lại sẽ yêu cầu xác nhận thay câu hỏi. <button id="restore-matrix" class="secondary">Khôi phục ma trận đã chốt</button></div>':'';
}
function validQuestionCount(){
 const slots=slotsFor(state.rows);
 return slots.filter(s=>{const q=state.questions.find(x=>x.id===s.id);return q?.prompt?.trim()&&q?.explanation?.trim();}).length;
}
function qeditor(q,s,i){
 const qfield=(k,v,area=true)=>area?'<textarea data-q="'+i+':'+k+'" maxlength="'+(k==='prompt'?1800:k==='rubricText'?5000:2000)+'">'+esc(v)+'</textarea>':'<input data-q="'+i+':'+k+'" value="'+esc(v)+'" maxlength="500">';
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
 const n=validQuestionCount();
 root.innerHTML='<section class="panel"><h3>Tạo đề từ ma trận đã chốt</h3><p class="muted">Chỉ nạp câu khớp lớp, môn, chủ đề, mức và dạng. Các câu anh/chị đã nhập được giữ nguyên.</p><div id="question-bank-coverage" class="callout" role="status"></div><div class="actions"><button id="use-bank">Nạp câu còn thiếu từ kho</button><button id="empty-questions" class="secondary">Viết câu thủ công</button></div><div class="callout warning">Kho câu hỏi tự luyện chưa được thẩm định để dùng làm đề chính thức; mức độ từ kho công khai chỉ là gợi ý. Nếu thiếu câu, công cụ để ô trống, không tự bịa.</div></section><section class="panel"><h3>Soạn câu mới bằng AI</h3><p class="muted">Sao chép yêu cầu có ma trận và ngữ liệu, dùng công cụ AI anh/chị có quyền sử dụng, rồi dán JSON vào đây. Không tự gửi ngữ liệu sang dịch vụ ngoài.</p><div class="actions"><button id="copy-prompt" class="secondary">Sao chép prompt AI</button><button id="download-prompt" class="quiet">↓ Tải prompt TXT</button><button id="copy-missing-prompt" class="secondary">Sao chép prompt chỉ cho ô trống</button></div><details '+(aiEnabled?'open':'')+' style="margin:15px 0"><summary>AI trực tiếp · '+(aiEnabled?'đã được quản trị cấu hình':'chưa cấu hình máy chủ')+'</summary><p class="muted">Kênh OpenAI tùy chọn, chỉ dành cho giáo viên có mã truy cập; giới hạn tối đa 40 câu/lượt và ngân sách máy chủ. Không lưu mã.</p><label class="field">Mã giáo viên<input id="ai-token" type="password" autocomplete="off" maxlength="200" '+(!aiEnabled?'disabled':'')+'></label><label class="check" style="margin:12px 0"><input id="ai-consent" type="checkbox" '+(!aiEnabled?'disabled':'')+'>Tôi xác nhận không có dữ liệu cá nhân, được phép gửi ngữ liệu đến OpenAI và hiểu lần tạo có thể phát sinh phí API.</label><button id="generate-ai" '+(!aiEnabled?'disabled':'')+'>Tạo câu bằng AI</button></details><label class="field">JSON câu hỏi<textarea id="questions-json" rows="5" placeholder="JSON gồm danh sách questions"></textarea></label><div class="actions"><button id="import-questions" class="secondary">Nhập & kiểm tra toàn bộ</button><button id="import-missing-questions" class="secondary">Nhập bổ sung ô trống</button></div></section><section class="panel"><h3>Biên tập câu hỏi <span class="pill">'+n+'/'+slots.length+' có nội dung</span></h3><p class="muted">Giáo viên cần tự giải, kiểm tra mức độ, nguồn và đáp án. Không dùng câu chưa kiểm chứng.</p>'+state.questions.map((q,i)=>qeditor(q,slots[i],i)).join('')+'</section><div class="actions"><button data-step="1" class="quiet">← Ma trận</button><span class="spacer"></span><button id="review">Kiểm tra & xem đề →</button></div>'; refreshQuestionCoverage();
}
function paper(qs){
 let type='';
 return '<div class="paper"><h4>'+esc(state.meta.school||'TỔ CHUYÊN MÔN')+'</h4><h3>'+esc(state.meta.title.toUpperCase())+'</h3><p style="text-align:center">Môn '+esc(state.meta.subject)+' · Lớp '+state.meta.grade+' · '+state.meta.minutes+' phút</p><p>Họ tên: .............................................. Lớp: ..........</p>'+(!reviewed?'<p style="text-align:center"><strong>DỰ THẢO</strong></p>':'')+(unequalScoreNote(state.rows)?'<p><strong>Lưu ý điểm:</strong> '+esc(unequalScoreNote(state.rows))+'</p>':'')+qs.map(q=>{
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
function replaceOK(){return !state.questions.some(questionHasWork)||confirm('Thao tác này thay phần câu hỏi đang có. Tiếp tục?');}
function download(data,name,type){
 const blob=data instanceof Blob?data:new Blob([data],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function asJson(value,name){download(JSON.stringify(value,null,2),name,'application/json');}
function exportWord(k){const label={exam:'De_hoc_sinh',key:'Dap_an',matrix:'Ma_tran',spec:'Ban_dac_ta'};download(docx(state.meta,state.rows,state.questions,k,reviewed),label[k]+'_Lop_'+state.meta.grade+'.docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document');msg('Đã tạo file Word '+label[k]+'.');}
function useSample(grade=5){
 if(busy)return;if(!replaceOK())return;
 state=defaults();if(grade===3){state.meta.grade=3;state.meta.subject='Tin học';state.meta.title='Đề ôn tập môn Tin học';state.meta.kind='practice';state.topicText='Thông tin và thiết bị | Nhận biết thiết bị, hiểu thông tin và vận dụng để quyết định phù hợp.';state.topicScope='3|tin học';}approved='';scoreAccepted='';reviewed=false;state.rows=autoMatrix(splitLines(state.topicText),state.config,state.weights);
 approved=fingerprint();state.questions=fromBank(state.rows,bank,state.meta.grade,state.meta.subject).questions;
 go(2);msg('Đã nạp bộ mẫu 10 câu '+state.meta.subject+' '+state.meta.grade+', ma trận 4–3–3. Hãy kiểm tra đáp án trước khi xuất.');
}
function validateImportedMatrix(value){
 const raw=Array.isArray(value)?value:value?.rows;
 validateMatrix(raw);return raw.map(r=>({id:r.id,topic:r.topic,objective:r.objective,level:r.level,type:r.type,count:r.count,points:r.points}));
}
function cleanQuestionData(q,s){
 if(!q||q.id!==s.id||q.rowId!==s.rowId)throw Error('Câu hỏi không khớp ô ma trận.');
 const b=blankQuestion(s),str=(v,max)=>{
  if(v===undefined)return '';
  if(typeof v!=='string'||v.length>max)throw Error('Nội dung câu '+s.id+' trong hồ sơ không hợp lệ hoặc quá dài. Chưa nhập đè.');
  return v;
 };
 if(!Array.isArray(q.options)||q.options.some(o=>typeof o!=='string'||o.length>500)||
   (s.type==='tf'&&q.options.length!==4)||(s.type==='mcq'&&![3,4].includes(q.options.length))||(['short','essay'].includes(s.type)&&q.options.length))throw Error('Phương án câu '+s.id+' trong hồ sơ không hợp lệ. Chưa nhập đè.');
 if(s.type==='mcq'&&q.answer!==''&&(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length))throw Error('Đáp án câu '+s.id+' trong hồ sơ không hợp lệ. Chưa nhập đè.');
 if(s.type==='tf'&&(!Array.isArray(q.answer)||q.answer.length!==4||q.answer.some(v=>v!==''&&typeof v!=='boolean')))throw Error('Đáp án đúng/sai trong hồ sơ không hợp lệ. Chưa nhập đè.');
 return {...b,prompt:str(q.prompt,1800),explanation:str(q.explanation,2000),origin:str(q.origin,250)||b.origin,options:s.type==='tf'?Array.from({length:4},(_,i)=>str(q.options?.[i],500)):s.type==='mcq'&&Array.isArray(q.options)&&[3,4].includes(q.options.length)?q.options.map(x=>str(x,500)):b.options,answer:s.type==='tf'?Array.from({length:4},(_,i)=>typeof q.answer?.[i]==='boolean'?q.answer[i]:''):s.type==='mcq'?Number.isInteger(q.answer)&&q.answer>=0&&q.answer<=3?q.answer:'':str(q.answer,2000),rubric:Array.isArray(q.rubric)?q.rubric.slice(0,12).map(r=>({criterion:str(r?.criterion,500),points:r?.points})):[],rubricText:typeof q.rubricText==='string'?str(q.rubricText,5000):undefined};
}
$('sample').addEventListener('click',()=>useSample(5));
$('save').addEventListener('click',()=>{
 if(busy)return;
 if(state.rows.some(r=>!Number.isInteger(r.points)||!Number.isInteger(r.count))){warn('Ma trận có ô số không hợp lệ. Sửa ô số trước khi lưu; câu hỏi cũ vẫn được giữ.');return;}
 asJson({...state,approved,scoreAccepted},'Ho_so_de_thi.json');
 msg('Đã lưu hồ sơ vào file riêng. File chứa đáp án, chỉ chia sẻ với giáo viên.'+(canRestoreMatrix()?' Ma trận chưa chốt lại; hồ sơ giữ cả ma trận đã chốt và câu hỏi cũ.':''));
});
$('reset').addEventListener('click',()=>{if(!busy&&confirm('Tạo hồ sơ mới? Hãy tải JSON trước nếu cần giữ đề hiện tại.')){state=defaults();approved='';scoreAccepted='';reviewed=false;step=0;msg('');render();}});
$('load').addEventListener('change',async e=>{
 const file=e.target.files[0];e.target.value='';if(!file||busy)return;
 try{if(file.size>1500000)throw Error('Hồ sơ quá lớn.');const s=JSON.parse(await file.text());if(s.version!==1)throw Error('Phiên bản hồ sơ không hợp lệ.');validateMeta(s.meta);
 if(!Array.isArray(s.rows)||s.rows.length>80)throw Error('Hồ sơ ma trận không hợp lệ.');
 const rows=s.rows.map(r=>{
  if(!r||typeof r.id!=='string'||!/^r[\w-]+$/.test(r.id)||r.id.length>45||!Object.hasOwn(TYPES,r.type)||typeof r.topic!=='string'||r.topic.length>160||typeof r.objective!=='string'||r.objective.length>350||![1,2,3].includes(r.level)||!Number.isInteger(r.count)||r.count<0||r.count>80||!Number.isInteger(r.points)||r.points<0||r.points>1000)throw Error('Dòng ma trận không hợp lệ. Hồ sơ đang mở không bị thay đổi.');
  return {id:r.id,topic:r.topic,objective:r.objective,level:r.level,type:r.type,count:r.count,points:r.points};
 });
 if(new Set(rows.map(r=>r.id)).size!==rows.length)throw Error('Mã dòng trùng.');
 let matrixValid=true;try{validateMatrix(rows);}catch{matrixValid=false;}
 const next=defaults();next.meta=Object.fromEntries(Object.keys(next.meta).map(k=>[k,s.meta[k]]));next.topicText=typeof s.topicText==='string'?s.topicText.slice(0,6000):'';next.topicMode='manual';next.topicScope=next.meta.grade+'|'+normalize(next.meta.subject);next.rows=rows;
 if(s.config&&Object.keys(TYPES).every(k=>s.config[k]&&Number.isInteger(s.config[k].count)&&s.config[k].count>=0&&s.config[k].count<=80&&Number.isInteger(s.config[k].points)&&s.config[k].points>=0&&s.config[k].points<=1000))next.config=Object.fromEntries(Object.keys(TYPES).map(k=>[k,{count:s.config[k].count,points:s.config[k].points}]));
 if(Array.isArray(s.weights)&&s.weights.length===3&&s.weights.every(x=>Number.isInteger(x)&&x>=0&&x<=100))next.weights=s.weights.slice();
 if(!Array.isArray(s.questions))throw Error('Hồ sơ thiếu danh sách câu hỏi.');
 let previousApproval='';
 if(typeof s.approved==='string'&&s.approved){
  try{const prior=JSON.parse(s.approved);if(!Array.isArray(prior)||prior.length!==5)throw Error();
   const [grade,subject,kind,source,oldRows]=prior;
   validateMeta({...next.meta,grade,subject,kind,source});validateMatrix(oldRows);previousApproval=JSON.stringify(prior);
  }catch{throw Error('Ma trận đã chốt trong hồ sơ không hợp lệ. Hồ sơ đang mở không bị thay đổi.');}
 }
 if(s.questions.length){
  const questionRows=previousApproval?JSON.parse(previousApproval)[4]:matrixValid?rows:null;
  if(!questionRows)throw Error('Hồ sơ cũ có câu hỏi nhưng ma trận chưa hợp lệ. Giữ file này để phục hồi; chưa nhập đè hồ sơ đang mở.');
  const slots=slotsFor(questionRows);
  if(s.questions.length!==slots.length)throw Error('Hồ sơ có số câu không khớp. Chưa nhập đè.');
  next.questions=slots.map((slot,i)=>cleanQuestionData(s.questions[i],slot));
 }
 if((state.rows.length||state.questions.some(questionHasWork))&&!confirm('Mở hồ sơ khác sẽ thay nội dung đang mở. Tiếp tục?'))return;
 state=next;approved=previousApproval;scoreAccepted=typeof s.scoreAccepted==='string'&&s.scoreAccepted===approved?s.scoreAccepted:'';reviewed=false;
 if(locked()&&!state.questions.length)state.questions=slotsFor(rows).map(blankQuestion);
 step=locked()?2:rows.length?1:0;msg('Đã mở hồ sơ. Xác nhận rà soát cần thực hiện lại.'+(canRestoreMatrix()?' Ma trận đã thay đổi; câu hỏi cũ được giữ, có thể khôi phục ma trận đã chốt.':''));render();
 }catch(err){warn(err.message);}
});
$('steps').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b)go(+b.dataset.step);});
root.addEventListener('input',e=>{
 const el=e.target;
 if(busy)return;
 if(el.dataset.meta){const k=el.dataset.meta,oldSubject=state.meta.subject,oldKind=state.meta.kind;
  const defaultTitle=(oldKind==='practice'?'Đề ôn tập môn ':'Đề kiểm tra môn ')+oldSubject;
  state.meta[k]=['grade','minutes'].includes(k)?Number(el.value):el.value;

  if((k==='kind'||k==='subject')&&state.meta.title===defaultTitle){state.meta.title=(state.meta.kind==='practice'?'Đề ôn tập môn ':'Đề kiểm tra môn ')+state.meta.subject;const title=root.querySelector('[data-meta="title"]');if(title)title.value=state.meta.title;}
  // Update both the topic and bank hints during input, not on blur; a height
  // change on blur could move the Generate button underneath a pending click.
  if(k==='grade'||k==='subject'){
   if(state.topicMode==='auto'&&state.topicScope!==topicScope())suggestTopics();
   refreshSetupChoices();
  }
  markEdit();}
 if(el.id==='topics'){state.topicText=el.value;state.topicMode='manual';state.topicScope=topicScope();reviewed=false;refreshTopicStatus();updateSummary();}
 if(el.dataset.config){const [k,f]=el.dataset.config.split(':');state.config[k][f]=f==='points'?(el.value.trim()===''?0:cents(el.value)):Number(el.value);updateSummary();}
 if(el.dataset.weight!==undefined){state.weights[+el.dataset.weight]=Number(el.value);updateSummary();}
 if(el.dataset.row){const [i,k]=el.dataset.row.split(':');state.rows[i][k]=k==='points'?cents(el.value):['count','level'].includes(k)?Number(el.value):el.value;markEdit();matrixStatus();}
 if(el.dataset.q){const [i,k]=el.dataset.q.split(':');const q=state.questions[i];if(!q)return;
  if(k.startsWith('option-'))q.options[+k.split('-')[1]]=el.value;
  else if(k.startsWith('tf-'))q.answer[+k.split('-')[1]]=el.value===''?'':el.value==='true';
  else if(k==='answer'&&slotsFor(state.rows)[i].type==='mcq')q.answer=el.value===''?'':Number(el.value);
  else if(k==='rubricText'){q.rubricText=el.value;q.rubric=el.value.split('\n').filter(s=>s.trim()).map(s=>{const at=s.lastIndexOf('|');return {criterion:at<0?s:s.slice(0,at).trim(),points:at<0?NaN:cents(s.slice(at+1))};});}
  else q[k]=el.value;
  reviewed=false;renderSteps();refreshQuestionCoverage();
 }
});
root.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='teacher-review'){reviewed=el.checked;$('paper-preview').innerHTML=paper(numberedQuestions(currentQs()));$('export-state').textContent=reviewed?'Đã xác nhận rà soát.':'Chưa xác nhận rà soát: xuất Word có nhãn DỰ THẢO.';updateSummary();}
 if(el.id==='bank-topic'&&el.value){setTopics(el.value==='Phân số'?'Phân số | Nhận biết phân số, tính toán và giải bài toán.':el.value,'manual');}
 if(el.dataset.meta==='grade'||el.dataset.meta==='kind'||el.dataset.meta==='subject'){
  if((el.dataset.meta==='grade'||el.dataset.meta==='subject')&&state.topicMode==='auto'&&state.topicScope!==topicScope())suggestTopics();
  refreshSetupChoices();
 }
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
 if(id==='topic-autofill'){
  if(state.topicMode==='manual'&&state.topicText&&!confirm('Thay chủ đề đã tự sửa bằng gợi ý mới?'))return;
  suggestTopics(true);refreshSetupChoices();return;
 }
 if(id==='topic-add'){
  const entry=catalogMatch(),t=$('catalog-topic').value;
  if(!entry||!entry.topics.includes(t))throw Error('Chọn một bài hoặc chủ đề trước.');
  const old=splitLines(state.topicText);
  if(old.some(x=>normalize(x.topic)===normalize(t)))throw Error('Chủ đề đã có trong danh sách.');
  if(old.length>=12)throw Error('Tối đa 12 chủ đề mỗi đề.');
  setTopics((state.topicText.trim()?state.topicText.trim()+'\n':'')+t+' | '+draftObjective(t,entry),'manual');return;
 }
 if(id==='auto-score'){state.config=autoScoreConfig(state.config);for(const t of Object.keys(TYPES))root.querySelector('[data-config="'+t+':points"]').value=state.config[t].points/100;updateSummary();msg('Đã chia tổng 10 điểm theo số câu; có thể chỉnh lại.');return;}
 if(id==='auto'){validateMeta(state.meta);const topics=splitLines(state.topicText);const rows=autoMatrix(topics,state.config,state.weights);if(!replaceOK())return;state.rows=rows;state.questions=[];approved='';scoreAccepted='';reviewed=false;go(1);if(topics.some(t=>!t.objective.trim()))msg('Đã tạo ma trận và gợi ý yêu cầu cần đạt theo mức. Thầy cô chỉnh lại theo chương trình môn trước khi chốt.');return;}
 if(id==='existing-matrix'){validateMeta(state.meta);if(!state.rows.length)state.rows=[{id:'r1',topic:'',objective:'',level:1,type:'mcq',count:10,points:1000}];go(1);return;}
 if(id==='add-row'){state.rows.push({id:'r'+(crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2)),topic:'',objective:'',level:1,type:'mcq',count:1,points:100});reviewed=false;render();return;}
 if(id==='matrix-download'){asJson(validateMatrix(state.rows),'Ma_tran.json');return;}
 if(id==='matrix-word'){exportWord('matrix');return;}
 if(id==='matrix-import'){const rows=validateImportedMatrix(importMatrixText($('matrix-json').value));if(!replaceOK())return;state.rows=rows;state.questions=[];approved='';scoreAccepted='';reviewed=false;render();msg('Ma trận hợp lệ. Hãy xác nhận trước khi tạo đề.');return;}
 if(id==='restore-matrix'){restoreMatrix();return;}
 if(id==='confirm-matrix'){
  validateMeta(state.meta);validateMatrix(state.rows);
  if(needsScoreReview()&&scoreAccepted!==fingerprint()&&!$('score-ack')?.checked){warn('Hãy xác nhận bảng phân bố điểm khác nhau trước khi chốt ma trận.');$('score-ack')?.focus();return;}
  if(approved!==fingerprint()){if(!replaceOK())return;approved=fingerprint();state.questions=slotsFor(state.rows).map(blankQuestion);reviewed=false;}
  else if(!state.questions.length)state.questions=slotsFor(state.rows).map(blankQuestion);
  scoreAccepted=approved;go(2);return;
 }
 if(id==='use-bank'){const {questions,shortages,added,preserved}=fromBank(state.rows,bank,state.meta.grade,state.meta.subject,state.questions);if(!added){warn('Không có thêm câu khớp các ô trống. Giữ nguyên câu hỏi đã nhập.');return;}replaceQuestions(questions);const missing=Object.values(shortages).reduce((a,b)=>a+b,0);msg('Đã nạp thêm '+added+' câu'+(preserved?', giữ '+preserved+' ô đã nhập':'')+(missing?'; còn '+missing+' ô thiếu. Hãy bổ sung thủ công hoặc AI.':'. Không còn ô trống; cần giáo viên kiểm tra và hoàn thiện câu đang soạn.'),!!missing);return;}
 if(id==='empty-questions'){if(!replaceOK())return;replaceQuestions(slotsFor(state.rows).map(blankQuestion));return;}
 if(id==='copy-prompt'||id==='copy-missing-prompt'){const p=promptFor(state.meta,state.rows,id==='copy-missing-prompt'?state.questions:null);try{await navigator.clipboard.writeText(p);msg('Đã sao chép prompt. Chỉ dùng AI được phép xử lý nội dung này.');}catch{download(p,'Prompt_tao_de.txt','text/plain;charset=utf-8');msg('Đã tải prompt TXT để dùng với AI.');}return;}
 if(id==='download-prompt'){download(promptFor(state.meta,state.rows),'Prompt_tao_de.txt','text/plain;charset=utf-8');return;}
 if(id==='import-missing-questions'){const n=missingSlots(state.rows,state.questions).length;const qs=mergeMissingQuestions(JSON.parse($('questions-json').value),state.rows,state.questions);replaceQuestions(qs);msg('Đã nhập bổ sung '+n+' ô trống, giữ nguyên câu đã biên tập. Cần giáo viên rà soát.');return;}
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
function refreshBankAfterLoad(){if(step===0)refreshSetupChoices();else if(step===1)showBankCoverage('matrix-bank-coverage',state.rows);else if(step===2)refreshQuestionCoverage();}
fetch('./learning-bank.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(v=>{if(!Array.isArray(v))throw Error();bank=[...pilotBank,...v];bankReady=true;refreshBankAfterLoad();}).catch(()=>{bankReady=true;bankLoadError=true;refreshBankAfterLoad();});
fetch('/api/exam/status',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{aiEnabled=v?.enabled===true;if(step===2&&!state.questions.some(questionHasWork)&&!$('questions-json')?.value&&!$('ai-token')?.value)renderQuestions();}).catch(()=>{});
