export const MAX_BYTES=20*1024*1024;
export const MAX_PIXELS=40_000_000;
export const MAX_SIDE=16384;
export type Format='JPEG'|'PNG'|'WebP';
export type Flag='present'|'absent'|'unknown';
export type ImageHeader={format:Format;width:number;height:number;exif:Flag;gps:Flag};
export type PixelStats={samples:number;brightness:number;contrast:number;dark:number;bright:number;blurIndex:number|null;histogram:number[]};
export type ImageReport=ImageHeader & PixelStats & {schema:1;bytes:number;sampleWidth:number;sampleHeight:number};
export function validDimensions(w:number,h:number){return Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&w<=MAX_SIDE&&h<=MAX_SIDE&&w*h<=MAX_PIXELS;}
export function validReport(x:unknown):x is ImageReport{
 if(!x||typeof x!=='object')return false;const r=x as ImageReport;
 const pct=(n:unknown)=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=100;
 const flag=(v:unknown)=>v==='present'||v==='absent'||v==='unknown';
 return r.schema===1&&['JPEG','PNG','WebP'].includes(r.format)&&validDimensions(r.width,r.height)&&flag(r.exif)&&flag(r.gps)&&!(r.exif==='absent'&&r.gps!=='absent')&&Number.isInteger(r.bytes)&&r.bytes>0&&r.bytes<=MAX_BYTES&&Number.isInteger(r.sampleWidth)&&Number.isInteger(r.sampleHeight)&&r.sampleWidth>0&&r.sampleWidth<=640&&r.sampleHeight>0&&r.sampleHeight<=640&&Number.isInteger(r.samples)&&r.samples>0&&r.samples<=r.sampleWidth*r.sampleHeight&&pct(r.brightness)&&pct(r.contrast)&&pct(r.dark)&&pct(r.bright)&&r.dark+r.bright<=100.01&&(r.blurIndex===null||(typeof r.blurIndex==='number'&&Number.isFinite(r.blurIndex)&&r.blurIndex>=0&&r.blurIndex<=1_040_400))&&Array.isArray(r.histogram)&&r.histogram.length===16&&r.histogram.every(n=>Number.isInteger(n)&&n>=0)&&r.histogram.reduce((a,b)=>a+b,0)===r.samples;
}
const round=(n:number)=>Math.round(n*100)/100;
// Rec.709 luma on encoded RGB, not linear-light photometry. Ignore nonopaque pixels.
export function pixelStats(data:Uint8ClampedArray,w:number,h:number):PixelStats{
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<=0||h<=0||w>640||h>640||data.length!==w*h*4)throw new Error('Amostra inválida.');
 const lum=new Float32Array(w*h);lum.fill(-1);const histogram=Array<number>(16).fill(0);let n=0,sum=0,sq=0,dark=0,bright=0;
 for(let i=0;i<lum.length;i++){const p=i*4;if(data[p+3]!==255)continue;const v=(2126*data[p]+7152*data[p+1]+722*data[p+2])/10000;lum[i]=v;n++;sum+=v;sq+=v*v;histogram[Math.min(15,Math.floor(v/16))]++;if(v<=10)dark++;if(v>=245)bright++;}
 if(!n)throw new Error('A imagem não contém pixels totalmente opacos na amostra.');
 let count=0,ls=0,lss=0;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;const a=lum[i],b=lum[i-1],c=lum[i+1],d=lum[i-w],e=lum[i+w];if(Math.min(a,b,c,d,e)<0)continue;const lap=b+c+d+e-4*a;count++;ls+=lap;lss+=lap*lap;}
 const result={samples:n,brightness:round(sum/n/255*100),contrast:round(Math.sqrt(Math.max(0,sq/n-(sum/n)**2))/255*100),dark:round(dark/n*100),bright:round(bright/n*100),blurIndex:count>=100?round(Math.max(0,lss/count-(ls/count)**2)):null,histogram};lum.fill(0);return result;
}
export function aspect(w:number,h:number){if(!validDimensions(w,h))return '—';let a=w,b=h;while(b){const r=a%b;a=b;b=r;}return `${w/a}:${h/a}`;}
export type Light={angle:number;distance:number;intensity:number;kelvin:number};
export const PRESETS:Record<string,{label:string;lights:Light[];description:string}>={
 frontal:{label:'Frontal',lights:[{angle:0,distance:2,intensity:80,kelvin:5500}],description:'Luz alinhada à câmera. Reduz a percepção de sombras laterais.'},
 lateral:{label:'Lateral',lights:[{angle:90,distance:2,intensity:80,kelvin:5500}],description:'Luz a 90°. Evidencia relevo e cria separação entre lado claro e escuro.'},
 diagonal:{label:'Diagonal',lights:[{angle:45,distance:2,intensity:80,kelvin:5500}],description:'Luz a 45°. Combina definição de volume e visibilidade da superfície.'},
 contra:{label:'Contraluz',lights:[{angle:180,distance:2,intensity:80,kelvin:5500}],description:'Luz atrás do objeto. Realça o contorno, mas deixa a frente menos iluminada.'},
 tres:{label:'Três pontos',lights:[{angle:45,distance:2,intensity:90,kelvin:5500},{angle:-45,distance:2,intensity:40,kelvin:5500},{angle:160,distance:2,intensity:60,kelvin:6500}],description:'Fonte principal, preenchimento e recorte. Compare as intensidades das três fontes.'}
};
export function lightPower(l:Light){return Math.max(0,l.intensity)/100/Math.max(.5,l.distance)**2;}
export function lightPosition(l:Light){const rad=l.angle*Math.PI/180,r=35+l.distance*18;return {x:160+Math.sin(rad)*r,y:150+Math.cos(rad)*r};}
export function lightColor(k:number){const t=Math.max(0,Math.min(1,(k-2700)/5300));return `rgb(${Math.round(255-65*t)},${Math.round(174+48*t)},${Math.round(106+149*t)})`;}
export const RATIOS=[{id:'16:9',w:16,h:9},{id:'4:3',w:4,h:3},{id:'1:1',w:1,h:1},{id:'4:5',w:4,h:5},{id:'9:16',w:9,h:16}] as const;
export function frameSize(w:number,h:number,maxW=320,maxH=320){const scale=Math.min(maxW/w,maxH/h);return {width:w*scale,height:h*scale};}
