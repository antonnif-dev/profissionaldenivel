import {product} from '../../config/product';
import {dateLabel} from '../finance/model';
import {KINDS,type Options,type ReportSection} from './model';
export async function createReportPdf(sections:ReportSection[],options:Options){const {jsPDF}=await import('jspdf');const doc=new jsPDF({unit:'mm',format:'a4',compress:true});doc.setProperties({title:KINDS[options.kind],author:product.name,subject:'Relatório privado'});let y=24;
 function header(){doc.setFillColor(32,25,58);doc.rect(0,0,210,13,'F');doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(255,255,255);doc.text(product.name+' | Documento privado',16,8);doc.setTextColor(30,30,40);y=24;}
 function ensure(n:number){if(y+n>276){doc.addPage();header();}}
 function text(s:string,size=10,bold=false){doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(size);const clean=s.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/[^\u0020-\u00ff\u2013\u2014\u2022\u20ac]/gu,'?');const parts=doc.splitTextToSize(clean,178) as string[];const step=size>=16?8:5;for(const l of parts){ensure(step);doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(size);doc.text(l,16,y);y+=step;}}
 header();text(KINDS[options.kind],18,true);text(`${dateLabel(options.period.from)} a ${dateLabel(options.period.to)}`);if(options.alias)text('Pseudônimo autorizado: '+options.alias);text('Exportação local. Este PDF não é criptografado.');y+=6;
 for(const section of sections){ensure(20);text(section.title,14,true);y+=2;for(const l of section.lines)text(l);y+=7;}
 const pages=doc.getNumberOfPages();for(let i=1;i<=pages;i++){doc.setPage(i);doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(90,90,100);doc.text(`Privado | ${i}/${pages}`,16,289);}
 return doc;
}
