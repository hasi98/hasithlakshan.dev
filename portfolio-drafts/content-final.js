// Content for the final drafts (13 to 15). Edit text here once and all three update.
const GH = 'https://github.com/hasi98/';
const NAME = 'Hasith Lakshan', ROLE = 'System and network administrator';
const INTRO = 'I keep servers, networks and workstations running, on Linux and Windows. I’m self-taught, with eight years in IT, six of them as a system administrator.';
const JOBS = [
  // Duties confirmed by Hasith. Only the employer (o) is still missing; add it, then delete draft:true.
  { t:'System Administrator', o:'Employer to be added', y:'2020 to 2026', d:['Looked after hardware and software','Ran backups','Monitored servers'], draft:true },
  { t:'Technical Assistant', o:'Sabaragamuwa University, Sri Lanka', y:'2018 to 2020', d:['Hardware and software support for staff and students','Maintenance and repairs for computer labs, classrooms and offices','Software installs, updates and upgrades','IT inventory and asset tracking'] },
  { t:'Web Committee Member', o:'Sabaragamuwa University, Sri Lanka', y:'2018 to 2020', d:['Helped improve and maintain the university website'] }
];
const SKILLS = [
  ['Linux',['systemd services','cron jobs','Service accounts','Debian, RHEL and Arch families']],
  ['Windows',['Windows services','Windows Firewall','Software rollout','User support']],
  ['Network',['Firewall rules','DNS','LAN discovery','Traffic and latency']],
  ['Hardware',['Diagnosis','Repairs','Lab maintenance','Asset tracking']],
  ['Automation',['Bash','Python','Go','GitHub Actions']],
  ['Cloud and data',['AWS, Oracle Cloud, OVH','Cloudflare','PostgreSQL, MySQL','Backup and restore']]
];
// Add a level when confirmed, for example ['English','B2'].
const LANGS = [['Sinhala',''],['English',''],['Deutsch','']];
const LANGTEXT = LANGS.map(l=>l[1]?`${l[0]} (${l[1]})`:l[0]).join(', ');
const SYS = [
  { id:'autoops', name:'AutoOps Sentinel', what:'Self-healing Linux monitoring', tech:'Go, systemd', url:GH+'AutoOps-Sentinel',
    desc:'Watches disk, memory, load and systemd services on a Linux server. It runs the fix itself, and sends an alert when a fix fails or doesn’t exist.' },
  { id:'nettle', name:'Nettle', what:'Network monitor and firewall for Windows', tech:'Rust, Windows service, SQLite', url:GH+'nettle', img:'nettle', w:980, h:640,
    desc:'Shows which apps use the network, blocks them or limits their speed, finds devices on the LAN and warns about new ones.' },
  { id:'starlink', name:'Starlink Monitor', what:'Satellite link monitoring', tech:'Rust, gRPC', url:GH+'Starlink_Monitor', img:'starlink', w:1024, h:560,
    desc:'Reads a dish over the local network and tracks latency, packet loss, outages and power draw.' },
  { id:'music', name:'One-command server setup', what:'Automated Linux deployment', tech:'Bash, systemd, cron', url:GH+'navidrome-music-sync',
    desc:'Turns a clean Linux machine into a music server: packages, service accounts, systemd units, cron jobs and firewall rules.' }
];
// Private repositories, so these have no link.
const MORE = [
  { id:'deploy', name:'Three-cloud deployment', what:'Automated releases to Linux servers', tech:'GitHub Actions, SSH, PM2',
    desc:'One push copies a service to Linux servers on AWS, Oracle Cloud and OVH, then restarts it on each one.' },
  { id:'business', name:'Business systems', what:'Fuel station, payroll, shop and client portal software', tech:'.NET, SQLite, Next.js, Cloudflare R2',
    desc:'Three offline-first Windows systems with user roles, scheduled backups and installers, plus <a href="https://portlora.com" target="_blank" rel="noopener">Portlora</a>, a live client portal I built and run.' }
];
const EMAIL = 'whlmuthukumara@gmail.com';
const SOCIAL = [['GitHub','https://github.com/hasi98'],['LinkedIn','https://www.linkedin.com/in/hasithlakshan/']];
// Taken from AutoOps Sentinel's own example config.
const CHECKS = [['Disk / over 90%','journalctl --vacuum-time=7d'],['Memory under 256 MB','drop caches, then alert'],['nginx stopped','systemctl restart nginx']];
const link = (u,t,c='') => `<a class="${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;
const shot = p => `<img src="img/${p.img}.jpg" width="${p.w}" height="${p.h}" alt="Screenshot of ${p.name}">`;

// Verified facts from each project's README, for drafts that show more detail.
const FACTS = {
  autoops:['Checks disk use, available memory, one-minute load and systemd service state','Has a dry-run mode that shows what it would do without running a fix','Writes alerts to a local log or sends them to a webhook, with a cooldown between alerts','Installs as a systemd service from a single file'],
  nettle:['Blocks apps with inbound and outbound Windows Firewall rules','Sets separate upload and download limits for each app','Alerts on new apps, new destinations, traffic spikes and new devices','Runs as a Windows service and keeps its data on the PC'],
  starlink:['Reads the dish directly over the local network','Records outages with exact times','Measures ping when the line is idle and when it is busy','Tracks data use and power, with CSV export'],
  music:['Detects the processor type and the Linux family','Creates systemd units, service permissions and a daily update job','Sets rules in UFW, firewalld or iptables','Runs on Ubuntu, Debian, AlmaLinux, Rocky, CentOS, Fedora and Arch']
};
