import type { MetadataRoute } from 'next';
import { canonicalOrigin } from '@/config/server';
export default function robots():MetadataRoute.Robots{const origin=canonicalOrigin();return {rules:{userAgent:'*',allow:'/',disallow:['/api/']},...(origin?{sitemap:`${origin}/sitemap.xml`}:{})};}
