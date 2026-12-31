import {validateMeta,validateMatrix,readQuestions,numberedQuestions,levelName,money,keyText,TYPES,totals,unequalScoreNote} from './core.mjs';
const xml=s=>String(s??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const run=(s,bold=false,size=24)=>'<w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="Times New Roman"/>'+(bold?'<w:b/>':'')+'<w:sz w:val="'+size+'"/></w:rPr>'+String(s??'').split(/(\t|\n)/).map(t=>t==='\n'?'<w:br/>':t==='\t'?'<w:tab/>':'<w:t xml:space="preserve">'+xml(t)+'</w:t>').join('')+'</w:r>';
function p(s,{bold=false,size=24,center=false,after=30,before=0,keep=false,tab=false,fourTab=false,lead=''}={}){
 return '<w:p><w:pPr><w:keepLines/>'+(keep?'<w:keepNext/>':'')+(center?'<w:jc w:val="center"/>':'')+'<w:spacing w:before="'+before+'" w:after="'+after+'" w:line="238" w:lineRule="auto"/>'+(fourTab?'<w:tabs><w:tab w:val="left" w:pos="2400"/><w:tab w:val="left" w:pos="4800"/><w:tab w:val="left" w:pos="7200"/></w:tabs>':tab?'<w:tabs><w:tab w:val="left" w:pos="4750"/></w:tabs>':'')+'</w:pPr>'+(lead?run(lead,true,size):'')+run(s,bold,size)+'</w:p>';
}
function table(headers,rows,widths){
 const borders=['top','left','bottom','right','insideH','insideV'].map(k=>'<w:'+k+' w:val="single" w:sz="4" w:color="8A9099"/>').join('');
 const row=(values,head)=>'<w:tr><w:trPr><w:cantSplit/>'+(head?'<w:tblHeader/>':'')+'</w:trPr>'+values.map((v,i)=>'<w:tc><w:tcPr><w:tcW w:w="'+widths[i]+'" w:type="dxa"/>'+(head?'<w:shd w:fill="E5EAF2"/>':'')+'</w:tcPr>'+p(v,{bold:head,size:22,after:32})+'</w:tc>').join('')+'</w:tr>';
 return '<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders>'+borders+'</w:tblBorders><w:tblCellMar><w:top w:w="64" w:type="dxa"/><w:left w:w="72" w:type="dxa"/><w:bottom w:w="64" w:type="dxa"/><w:right w:w="72" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+widths.map(w=>'<w:gridCol w:w="'+w+'"/>').join('')+'</w:tblGrid>'+row(headers,true)+rows.map(v=>row(v,false)).join('')+'</w:tbl>';
}
const enc=new TextEncoder();
const crcTable=Uint32Array.from({length:256},(_,i)=>{for(let j=0;j<8;j++)i=(i&1)?0xedb88320^(i>>>1):i>>>1;return i>>>0;});
const crc32=b=>{let c=0xffffffff;for(const x of b)c=crcTable[(c^x)&255]^(c>>>8);return(c^0xffffffff)>>>0;};
function concat(parts){let size=parts.reduce((a,b)=>a+b.length,0),out=new Uint8Array(size),offset=0;for(const b of parts){out.set(b,offset);offset+=b.length;}return out;}
function zip(entries){
 const chunks=[],central=[];let offset=0;
 for(const [path,content] of Object.entries(entries)){
  const n=enc.encode(path),data=enc.encode(content),crc=crc32(data);
  const l=new Uint8Array(30),lv=new DataView(l.buffer);
  lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,0x800,true);lv.setUint16(12,33,true);lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,n.length,true);
  chunks.push(l,n,data);
  const c=new Uint8Array(46),cv=new DataView(c.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint16(14,33,true);cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);central.push(c,n);offset+=l.length+n.length+data.length;
 }
 const cd=concat(central),end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,Object.keys(entries).length,true);ev.setUint16(10,Object.keys(entries).length,true);ev.setUint32(12,cd.length,true);ev.setUint32(16,offset,true);
 return concat([...chunks,cd,end]);
}
export function docx(meta,rows,raw,kind,reviewed=false){
 validateMeta(meta);validateMatrix(rows);
 if(!['exam','key','matrix','spec'].includes(kind))throw Error('Loại tài liệu không hợp lệ.');
 const qs=kind==='matrix'?[]:numberedQuestions(readQuestions(raw,rows));
 let body='';
 const docTitles={exam:meta.title,key:'ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM',matrix:'MA TRẬN ĐỀ',spec:'BẢN ĐẶC TẢ ĐỀ'};
 body+=p(meta.school||'TỔ CHUYÊN MÔN',{bold:true,center:true,size:22,after:36});
 body+=p(docTitles[kind].toUpperCase(),{bold:true,center:true,size:28,keep:true,after:50});
 body+=p(`Môn: ${meta.subject} • Lớp ${meta.grade} • ${meta.minutes} phút • ${totals(rows).count} câu • 10 điểm`,{center:true,size:24,after:84,keep:true});
 if(!reviewed)body+=p('DỰ THẢO — giáo viên rà soát trước khi sử dụng.',{center:true,bold:true,size:22,after:84,keep:true});
 const scoring=unequalScoreNote(rows);if(scoring)body+=p(scoring,{bold:true,size:22,after:85});
 if(kind==='exam'){
  body+=p('Họ và tên: .............................................................. Lớp: ..............',{after:120,keep:true});
  body+=p('Chọn một đáp án đúng nhất ở phần nhiều lựa chọn; làm các phần khác theo yêu cầu.',{size:22,after:55});
  let type='';
  for(const q of qs){
   if(type!==q.type){type=q.type;body+=p(TYPES[type].toUpperCase(),{bold:true,size:24,before:72,keep:true});}
   body+=p(q.prompt,{lead:`Câu ${q.number} (${money(q.points)} điểm). `,keep:true,after:22});
   if(q.type==='mcq'){
    const choices=q.options.map((s,i)=>'ABCD'[i]+'. '+s), four=choices.every(o=>o.length<=17), compact=choices.every(o=>o.length<=33);
    const lines=four?[choices.join('\t')]:compact?Array.from({length:Math.ceil(choices.length/2)},(_,i)=>choices.slice(i*2,i*2+2).join('\t')):choices;
    lines.forEach((s,i)=>body+=p(s,{size:23,after:i===lines.length-1?65:18,keep:i<lines.length-1,tab:compact,fourTab:four}));
   }else if(q.type==='tf'){
    q.options.forEach((s,i)=>body+=p('abcd'[i]+') '+s+'     Đúng ☐    Sai ☐',{size:23,after:i===3?84:26,keep:i<3}));
   }else if(q.type==='short'){body+=p('Trả lời: .....................................................................................................',{after:92});}
   else {body+=p('..................................................................................................................',{keep:true});body+=p('..................................................................................................................',{after:92});}
  }
  body+=p('— HẾT —',{center:true,bold:true,after:0,before:72});
 }else if(kind==='key'){
  if(qs.some(q=>q.type==='tf'))body+=p('Đúng/Sai: mỗi ý đúng nhận 1/4 điểm của câu. Giáo viên đối chiếu hướng dẫn chấm và quy định làm tròn của đơn vị.',{size:22});
  body+=table(['Câu','Điểm','Đáp án và hướng dẫn chấm'],qs.map(q=>[q.number,money(q.points),keyText(q)+'\n'+q.explanation+(q.rubric.length?'\nTiêu chí: '+q.rubric.map(r=>r.criterion+' ('+money(r.points)+'đ)').join('; '):'')]),[720,900,8018]);
 }else{
  body+=p('Dùng để lập đề nội bộ; không thay thế mẫu/ma trận bắt buộc của đơn vị.',{size:22,after:80});
  if(kind==='matrix'){
   body+=table(['Chủ đề','Mức','Dạng','Số câu','Điểm'],rows.map(r=>[r.topic,levelName(meta.grade,r.level),TYPES[r.type],r.count,money(r.points)]),[3650,1530,2658,900,900]);
   const levels=[1,2,3].map(l=>[levelName(meta.grade,l),totals(rows.filter(r=>r.level===l))]);
   body+=p('Tổng: '+totals(rows).count+' câu / 10 điểm',{bold:true,before:80});
   body+=p(levels.map(([l,t])=>l+': '+t.count+' câu · '+money(t.points)+' điểm').join(' | '),{size:22});
  }else{
   body+=table(['Chủ đề','Yêu cầu cần đạt','Mức / dạng','Câu / điểm'],rows.map(r=>[r.topic,r.objective,levelName(meta.grade,r.level)+'\n'+TYPES[r.type],qs.filter(q=>q.rowId===r.id).map(q=>q.number).join(', ')+'\n'+money(r.points)+' điểm']),[2338,3900,2120,1280]);
   body+=p('Nguồn câu hỏi và tình trạng rà soát',{bold:true,before:120});
   body+=p([...new Set(qs.map(q=>q.origin))].join('\n'),{size:22});
  }
 }
 const header='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 return zip({
 '[Content_Types].xml':header+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>',
 '_rels/.rels':header+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
 'word/document.xml':header+'<w:document xmlns:w="'+ns+'" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>'+body+'<w:sectPr><w:footerReference w:type="default" r:id="rId1"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="910" w:right="1134" w:bottom="980" w:left="1134" w:header="500" w:footer="500" w:gutter="0"/></w:sectPr></w:body></w:document>',
 'word/_rels/document.xml.rels':header+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/></Relationships>',
 'word/footer1.xml':header+'<w:ftr xmlns:w="'+ns+'"><w:p><w:pPr><w:jc w:val="center"/></w:pPr>'+run('Trang ',false,20)+'<w:fldSimple w:instr="PAGE"><w:r><w:t>1</w:t></w:r></w:fldSimple></w:p></w:ftr>'
 });
}
