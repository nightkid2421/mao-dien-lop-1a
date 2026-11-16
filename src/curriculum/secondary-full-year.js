// Composed annual practice sources. A lesson is a playable module, not a claim
// that a quiz replaces teacher-observed practical work or every textbook activity.
import {secondaryStemBanks} from './secondary-stem-year.js';
import {secondaryHumanitiesBanks} from './secondary-humanities-year.js';
import {secondaryDevelopmentBanks} from './secondary-development-year.js';
import {secondaryExperienceBanks} from './secondary-experience-year.js';
import {secondaryHistory9Banks} from './secondary-history9-year.js';
import {secondaryAppliedBanks} from './secondary-applied-year.js';
import {secondaryMusicBanks} from './secondary-music-year.js';
import {secondaryArtBanks} from './secondary-art-year.js';
import {secondaryEthicsBanks} from './secondary-ethics-year.js';
import {secondaryTechnology8Banks} from './secondary-technology8-year.js';
import {secondaryTechnology67Banks} from './secondary-technology67-year.js';
import {secondaryTechnology9Banks} from './secondary-technology9-year.js';
const banks=[secondaryStemBanks,secondaryHumanitiesBanks,secondaryMusicBanks,secondaryArtBanks,secondaryAppliedBanks,secondaryEthicsBanks,secondaryTechnology67Banks,secondaryTechnology8Banks,secondaryTechnology9Banks,secondaryExperienceBanks];
function additions(grade,subject){
 const lessons=banks.flatMap(bank=>bank[grade]?.[subject]||[]);
 if(subject==='pe')lessons.push(...secondaryDevelopmentBanks[grade].pe);
 if(grade===9&&subject==='history')lessons.push(...secondaryHistory9Banks);
 if(subject==='english')lessons.sort((a,b)=>(Number(a.bookUnits?.[0])||99)-(Number(b.bookUnits?.[0])||99));
 if(['informatics','technology','ethics'].includes(subject)){
  const numbered=lesson=>/(?:^|\s)Bài\s*\d/.test(lesson.title);
  lessons.sort((a,b)=>Number(numbered(b))-Number(numbered(a)));
 }
 return lessons;
}
export const secondaryYearBanks=Object.fromEntries([6,7,8,9].map(grade=>[grade,
 Object.fromEntries(['math','science','vietnamese','english','history','informatics','technology','ethics','music','art','pe','experience'].map(subject=>[subject,
  additions(grade,subject)
 ]))
]));
export const secondaryYearCoverage=Object.fromEntries(Object.entries(secondaryYearBanks).map(([grade,subjects])=>[grade,Object.fromEntries(Object.entries(subjects).map(([subject,lessons])=>[subject,lessons.map(l=>({id:l.id,title:l.title,sourceUrl:l.sourceUrl,sourceUnits:l.sourceUnits||[],activity:Boolean(l.activity)}))]))]));
