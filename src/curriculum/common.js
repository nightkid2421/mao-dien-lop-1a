export const VERSION='primary-core-v1';
export const rotate=(items,n=0)=>{const offset=n%items.length;return [...items.slice(offset),...items.slice(0,offset)];};
export function exercise(prompt,answer,hint,options,extra={}){
 const text=String(answer),choices=options?[...new Set([text,...options.map(String)])].slice(0,4):null;
 return {prompt,answer:text,hint,boardPrompt:prompt.length<=42?prompt:'Đọc đề rồi trả lời',solved:false,...extra,...(choices?{options:rotate(choices,extra.seed||0)}:{})};
}
export function expandUnits(grade,subject,units,repeats=1){
 return units.flatMap((unit,index)=>Array.from({length:repeats},(_,step)=>({...unit,grade,subject,unit:index+1,step,level:index*repeats+step+1,id:`g${grade}-${subject}-${index+1}-${step+1}`,focus:repeats>1?['Làm quen','Luyện tập','Vận dụng','Ôn tập'][step%4]:'Khám phá và luyện tập'})));
}
export const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
export function fraction(n,d){const g=gcd(n,d);return d/g===1?String(n/g):`${n/g}/${d/g}`;}
export const decimal=n=>String(Math.round(n*1000000)/1000000).replace('.',',');
