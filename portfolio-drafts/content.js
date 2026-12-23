// Shared by all three drafts. Edit text here once and every draft updates.
const GH = 'https://github.com/hasi98/';
const PROJECTS = [
  { id:'nettle', name:'Nettle', what:'Network monitor and firewall for Windows', img:'nettle', w:980, h:640,
    desc:'See which apps are using your connection, block the ones you don’t trust and cap the ones that hog it. Open source.',
    tech:'Rust, Tauri, React', url:GH+'nettle', cta:'View on GitHub' },
  { id:'starlink', name:'Starlink Monitor', what:'Live dashboard for a Starlink dish', img:'starlink', w:1024, h:560,
    desc:'Speed, latency, power draw and a 3D view of the sky above the dish, in a single 6.8 MB Windows app.',
    tech:'Rust, WebView2, WebGL', url:GH+'Starlink_Monitor', cta:'View on GitHub' },
  { id:'kade', name:'Kade AI', what:'Shopping assistant that speaks like a Sri Lankan', img:'kade', w:1500, h:1200,
    desc:'Chat in Sinhala, Tamil, Singlish or Tanglish and it finds the right gift on Kapruka. Built for the Kapruka Agent Challenge 2026.',
    tech:'Next.js, Gemini, MCP', url:'https://kade-ai.vercel.app', cta:'Try the live demo' },
  { id:'velocity', name:'Velocity', what:'Native download manager for Windows', img:'velocity', w:1122, h:642,
    desc:'Splits files across several connections, resumes after a restart and picks up downloads from your browser.',
    tech:'Rust, Slint', url:GH+'Velocity-Downloader', cta:'View on GitHub' }
];
const MORE = [
  ['Portlora','Client portal for freelancers','Next.js, Supabase',''],
  ['Designpull','Chrome extension that turns a website into a design spec','JavaScript',GH+'designpull'],
  ['AutoOps Sentinel','Linux monitoring agent that fixes what it finds','Go',GH+'AutoOps-Sentinel'],
  ['TubeSync','Self-hosted music server with one-line install','Python',GH+'navidrome-music-sync'],
  ['Media Downloader Pro','Desktop video and audio downloader','Python',GH+'Media-Downloader-Pro']
];
const EMAIL = 'whlmuthukumara@gmail.com';
const SOCIAL = [['GitHub','https://github.com/hasi98'],['LinkedIn','https://www.linkedin.com/in/hasithlakshan/'],['Twitter','https://twitter.com/hasith98']];
const shot = p => `<img src="img/${p.img}.jpg" width="${p.w}" height="${p.h}" alt="Screenshot of ${p.name}">`;
const link = (u,t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
