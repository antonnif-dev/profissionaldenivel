import {inspectImage} from './metadata';
import {MAX_BYTES,validDimensions,pixelStats,type ImageReport} from './model';
export async function analyzeFile(file:File,signal:AbortSignal):Promise<ImageReport>{
 if(!file.size||file.size>MAX_BYTES)throw new Error('Selecione um arquivo de até 20 MiB.');
 const bytes=new Uint8Array(await file.arrayBuffer());let header;try{signal.throwIfAborted();header=inspectImage(bytes);}finally{bytes.fill(0);}
 const mime={JPEG:'image/jpeg',PNG:'image/png',WebP:'image/webp'}[header.format];
 // No object URL, preview, upload, or persistence. The decoder handles orientation.
 const bitmap=await createImageBitmap(file.slice(0,file.size,mime),{imageOrientation:'from-image'});
 const canvas=document.createElement('canvas');let pixels:ImageData|undefined;
 try{signal.throwIfAborted();if(!validDimensions(bitmap.width,bitmap.height))throw new Error('Dimensões decodificadas fora do limite.');const scale=Math.min(1,640/Math.max(bitmap.width,bitmap.height));canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)throw new Error('Canvas indisponível neste navegador.');ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);pixels=ctx.getImageData(0,0,canvas.width,canvas.height);signal.throwIfAborted();const stats=pixelStats(pixels.data,canvas.width,canvas.height);return {...header,schema:1,width:bitmap.width,height:bitmap.height,bytes:file.size,sampleWidth:canvas.width,sampleHeight:canvas.height,...stats};}
 finally{pixels?.data.fill(0);bitmap.close();canvas.width=0;canvas.height=0;}
}
