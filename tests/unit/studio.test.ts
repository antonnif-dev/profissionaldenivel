import { describe,expect,it } from 'vitest';
import { aspect,frameSize,lightPower,pixelStats,validDimensions,validReport,PRESETS } from '../../src/features/studio/model';
import { gpsFlag,inspectImage } from '../../src/features/studio/metadata';
const pixels=(w:number,h:number,fn:(x:number,y:number)=>number)=>{const p=new Uint8ClampedArray(w*h*4);for(let i=0;i<w*h;i++)p.set([fn(i%w,Math.floor(i/w)),fn(i%w,Math.floor(i/w)),fn(i%w,Math.floor(i/w)),255],i*4);return p;};
describe('estúdio local',()=>{
 it('calcula preto e branco',()=>{const black=pixelStats(pixels(20,20,()=>0),20,20);expect(black.brightness).toBe(0);expect(black.dark).toBe(100);expect(black.blurIndex).toBe(0);const white=pixelStats(pixels(20,20,()=>255),20,20);expect(white.brightness).toBe(100);expect(white.bright).toBe(100);});
 it('mede contraste e bordas de padrão alternado',()=>{const r=pixelStats(pixels(20,20,(x,y)=>(x+y)%2?255:0),20,20);expect(r.brightness).toBe(50);expect(r.contrast).toBe(50);expect(r.blurIndex).toBeGreaterThan(1000);expect(r.histogram.reduce((a,b)=>a+b,0)).toBe(400);});
 it('ignora transparência',()=>{expect(()=>pixelStats(new Uint8ClampedArray(16),2,2)).toThrow();});
 it('valida formato e dimensões',()=>{expect(()=>inspectImage(new Uint8Array(50))).toThrow();expect(validDimensions(20000,10)).toBe(false);expect(validDimensions(8000,8000)).toBe(false);expect(aspect(1920,1080)).toBe('16:9');});
 it('detecta campo GPS no TIFF sem ler coordenadas',()=>{const b=Uint8Array.from([73,73,42,0,8,0,0,0,1,0,0x25,0x88,4,0,1,0,0,0,26,0,0,0,0,0,0,0]);expect(gpsFlag(b)).toBe('present');b[10]=0;expect(gpsFlag(b)).toBe('absent');expect(gpsFlag(b.slice(0,13))).toBe('unknown');});
 it('valida relatório numérico',()=>{const r={...pixelStats(pixels(20,20,()=>0),20,20),schema:1,format:'PNG',width:20,height:20,bytes:100,sampleWidth:20,sampleHeight:20,exif:'absent',gps:'absent'};expect(validReport(r)).toBe(true);expect(validReport({...r,gps:'present'})).toBe(false);expect(validReport({...r,brightness:101})).toBe(false);expect(validReport({...r,samples:1})).toBe(false);});
 it('dimensiona enquadramento e atenua a luz pela distância',()=>{expect(frameSize(16,9)).toEqual({width:320,height:180});expect(frameSize(9,16)).toEqual({width:180,height:320});expect(Object.keys(PRESETS)).toHaveLength(5);expect(lightPower({angle:0,distance:2,intensity:100,kelvin:5500})).toBe(.25);});
});
