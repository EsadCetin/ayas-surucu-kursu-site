import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { navy:'#07182a', ink:'#0b1220', gold:'#d9a441', gold2:'#f4c76a' }, boxShadow: { premium:'0 24px 80px rgba(2,8,23,.16)' } } }, plugins: [] };
export default config;
