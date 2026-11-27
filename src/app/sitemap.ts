import type { MetadataRoute } from 'next';
import { canonicalOrigin } from '@/config/server';
export default function sitemap():MetadataRoute.Sitemap{const origin=canonicalOrigin();return origin?['/privacidade','/termos'].map(path=>({url:origin+path})):[];}
