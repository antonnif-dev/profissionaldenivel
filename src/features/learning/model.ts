import {LESSONS} from '../../content/learning/catalog';
export type LessonProgress={schema:1;lessonId:string;checked:boolean[];answers:number[];completedAt:string|null};
export type LessonNote={schema:1;lessonId:string;text:string};
export type Favorite={schema:1;lessonId:string;active:boolean};
const lesson=(id:unknown)=>LESSONS.find(l=>l.id===id);
export function quizScore(id:string,answers:number[]){const l=lesson(id);if(!l||answers.length!==l.quiz.length||!answers.every((a,i)=>Number.isInteger(a)&&a>=0&&a<l.quiz[i].options.length))return null;return answers.filter((a,i)=>a===l.quiz[i].correct).length;}
export function validProgress(x:unknown):x is LessonProgress{if(!x||typeof x!=='object')return false;const p=x as LessonProgress,l=lesson(p.lessonId);return !!l&&p.schema===1&&Array.isArray(p.checked)&&p.checked.length===l.checklist.length&&p.checked.every(v=>typeof v==='boolean')&&Array.isArray(p.answers)&&p.answers.length===l.quiz.length&&p.answers.every((v,i)=>Number.isInteger(v)&&v>=-1&&v<l.quiz[i].options.length)&&(p.completedAt===null||typeof p.completedAt==='string'&&Number.isFinite(Date.parse(p.completedAt))&&p.checked.every(Boolean)&&quizScore(p.lessonId,p.answers)===l.quiz.length);}
export function validNote(x:unknown):x is LessonNote{if(!x||typeof x!=='object')return false;const p=x as LessonNote;return p.schema===1&&!!lesson(p.lessonId)&&typeof p.text==='string'&&p.text.length<=6000;}
export function validFavorite(x:unknown):x is Favorite{if(!x||typeof x!=='object')return false;const p=x as Favorite;return p.schema===1&&!!lesson(p.lessonId)&&typeof p.active==='boolean';}
export const normalized=(s:string)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
