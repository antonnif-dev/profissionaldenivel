"use client";
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function ThemeToggle(){
 const [theme,setTheme]=useState<'dark'|'light'>('dark');
 useEffect(()=>{let stored:string|null=null;try{stored=localStorage.getItem('cp-ui-theme');}catch{} const next=stored==='light'?'light':'dark';document.documentElement.dataset.theme=next;setTheme(next);},[]);
 function toggle(){const next=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;setTheme(next);try{localStorage.setItem('cp-ui-theme',next);}catch{}}
 return <Button type="button" variant="ghost" size="icon" onClick={toggle} aria-label={theme==='dark'?'Ativar tema claro':'Ativar tema escuro'}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</Button>;
}
