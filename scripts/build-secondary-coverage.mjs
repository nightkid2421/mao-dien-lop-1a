import fs from 'node:fs';
import {secondaryCourses} from '../src/curriculum/secondary-grade6.js';
import {secondaryHumanitiesCoverage} from '../src/curriculum/secondary-humanities-year.js';
const nums=(n)=>Array.from({length:n},(_,i)=>String(i+1));
const expected={
6:{math:nums(43),science:nums(55),informatics:nums(17),technology:nums(14),ethics:nums(12),experience:nums(9)},
7:{math:nums(37),science:nums(42),informatics:nums(16),technology:nums(16),ethics:nums(10),experience:nums(9)},
8:{math:nums(39),science:nums(47),informatics:[...nums(7),...['a','b'].flatMap(a=>[8,9,10,11].map(n=>`${n}${a}`)),...['12','13','14','15','16']],technology:nums(20),ethics:nums(10),experience:nums(9)},
9:{history:[...nums(21).map(n=>`LS${n}`),...nums(21).map(n=>`DL${n}`),'CHUNG1','CHUNG2'],math:nums(32),science:nums(51),informatics:[...nums(8),...['a','b'].flatMap(a=>[9,10,11,12,13].map(n=>`${n}${a}`)),...['14','15','16','17']],technology:[...nums(5),...nums(7).map(n=>`electric-${n}`),...nums(8).map(n=>`fruit-${n}`),...nums(7).map(n=>`food-${n}`)],ethics:nums(10),experience:nums(9)}
};
for(const grade of [6,7,8,9])Object.assign(expected[grade],{
 art:nums(16),music:nums(8).map(n=>`Chủ đề ${n}`),english:nums(12),vietnamese:nums(10),
 history:[...nums({6:20,7:18,8:19,9:21}[grade]).map(n=>`LS${n}`),...nums({6:30,7:19,8:12,9:21}[grade]).map(n=>`DL${n}`),...(grade===6?[]:['CHUNG1','CHUNG2'])]
});
const catalog=Object.entries(secondaryCourses).flatMap(([grade,subjects])=>Object.entries(subjects).map(([subject,lessons])=>{
 const mapped=[...new Set(lessons.slice(3).flatMap(l=>[...(l.sourceUnits||[]),...(l.bookUnits||[])].map(String)))];
 const sections=expected[grade]?.[subject]||[];
 return {grade:Number(grade),subject,lessons:lessons.length,questions:lessons.length*10,sourceExpectedSections:sections,mappedSections:mapped,unmappedExpectedSections:sections.filter(n=>!mapped.includes(n)),status:sections.length?'source-section-map-not-competency-certification':'chapter-practice-map-needs-detailed-textbook-audit',modules:lessons.map(l=>({id:l.id,title:l.title,sourceUrl:l.sourceUrl||null,sourceUnits:l.sourceUnits||l.bookUnits||[],questions:l.rows.length,activity:l.activity,rubric:l.rubric}))};
}));
const result={checkedAt:'2026-11-16',status:'expanded-sourced-practice-with-explicit-limits',totalLessons:catalog.reduce((n,c)=>n+c.lessons,0),totalQuestions:catalog.reduce((n,c)=>n+c.questions,0),limitations:[
'Numbered section mapping confirms topic allocation only; it does not certify every required competency or every SGK exercise.',
'Technology9 includes all three optional vocational strands as labelled grouped practice; school selection and teacher-observed practical assessment remain necessary.',
'Music follows eight themes and art follows sixteen numbered lessons per grade. Performance and practical skills require teacher observation.',
'English requires audio/listening/phonetic material and speaking assessment; Vietnamese requires teacher assessment of full writing and speaking tasks.',
'Local education content and optional second foreign language/ethnic language are not included.',
...(secondaryHumanitiesCoverage?.limitations||[])
],catalog};
fs.writeFileSync(new URL('../docs/secondary-coverage.json',import.meta.url),JSON.stringify(result,null,2)+'\n');
console.log({lessons:result.totalLessons,questions:result.totalQuestions,unmapped:catalog.filter(c=>c.unmappedExpectedSections.length).map(c=>({grade:c.grade,subject:c.subject,missing:c.unmappedExpectedSections}))});
