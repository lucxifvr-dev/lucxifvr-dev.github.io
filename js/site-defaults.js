window.SITE_DEFAULTS={
 "announce": {
  "on": false,
  "text": "",
  "link": ""
 },
 "maintenance": {
  "on": false,
  "text": "Estoy haciendo cambios en la página. Vuelve en un rato."
 },
 "lead": "Programador en formación de {edad}y. Hago distintos proyectos, entre ellos bots, herramientas y webs.",
 "terminal": [
  {
   "cmd": "whoami",
   "out": "lucxifvr · {edad}y · dev en formación"
  },
  {
   "cmd": "ls ~/proyectos",
   "out": "bots/   herramientas/   webs/"
  },
  {
   "cmd": "cat stack.txt",
   "out": "python  js  java  c++  html/css"
  },
  {
   "cmd": "./roadmap --next",
   "out": "→ ciberseguridad  [███░░░░░░░] 30%"
  }
 ],
 "projects": [
  {
   "title": "My Website",
   "tag": "HTML",
   "status": "Terminado",
   "dot": "online",
   "desc": "Mi portafolio personal para mostrar proyectos y redes de contacto.",
   "link": "https://github.com/lucxifvr-dev/lucxifvr-dev.github.io",
   "hue": "#ff2a2a",
   "code": "**<html>**\n  <head>...</head>\n  <body>\n    **.lucxifvr_**\n  </body>\n</html>"
  },
  {
   "title": "Bot Discord",
   "tag": "Python",
   "status": "Terminado",
   "dot": "online",
   "desc": "Bot en Python para automatizar tareas y mejorar la experiencia del servidor.",
   "link": "https://github.com/lucxifvr-dev/Bot-Discord",
   "hue": "#5865f2",
   "code": "**import** discord\n\nbot = commands.Bot(\n  prefix=**\"!\"**\n)\n\n@bot.command()\n**async def** ping(ctx):"
  },
  {
   "title": "Cybersecurity",
   "tag": "Soon",
   "status": "Próximamente",
   "dot": "idle",
   "desc": "Laboratorios, writeups y herramientas. Esta sección se llena pronto.",
   "link": "",
   "hue": "#3ddc84",
   "code": "$ nmap -sV target\n\n**PORT   STATE  SERVICE**\n22/tcp open   ssh\n80/tcp open   http\n\n$ **coming soon_**"
  }
 ],
 "skills": [
  {
   "name": "Python",
   "pct": 45,
   "lvl": "Básico-intermedio",
   "color": "#4b9fe8",
   "icon": "python"
  },
  {
   "name": "JavaScript",
   "pct": 25,
   "lvl": "Básico",
   "color": "#f7df1e",
   "icon": "js"
  },
  {
   "name": "HTML / CSS",
   "pct": 75,
   "lvl": "Intermedio-avanzado",
   "color": "#e34f26",
   "icon": "web"
  },
  {
   "name": "Java",
   "pct": 45,
   "lvl": "Básico-intermedio",
   "color": "#f89820",
   "icon": "java"
  },
  {
   "name": "C++",
   "pct": 25,
   "lvl": "Básico",
   "color": "#6a9fe0",
   "icon": "cpp"
  },
  {
   "name": "SQL",
   "pct": 25,
   "lvl": "Básico",
   "color": "#5fa8d3",
   "icon": "sql"
  }
 ],
 "areas": [
  {
   "name": "OSINT",
   "pct": 75,
   "lvl": "Casi avanzado",
   "color": "#ff2a2a",
   "icon": "search"
  },
  {
   "name": "Ingeniería social",
   "pct": 75,
   "lvl": "Casi avanzado",
   "color": "#c77dff",
   "icon": "users"
  }
 ],
 "posts": [],
 "avatars": [{"id":"b0"},{"id":"b1"},{"id":"b2"},{"id":"b3"},{"id":"b4"},{"id":"b5"},{"id":"b6"},{"id":"b7"}],
 "socials": {
  "instagram": {
   "on": true,
   "url": "https://www.instagram.com/ydeath.ro/",
   "sub": "@ydeath.ro"
  },
  "x": {
   "on": true,
   "url": "https://x.com/neuca",
   "sub": "@neuca"
  },
  "github": {
   "on": true,
   "url": "https://github.com/lucxifvr-dev",
   "sub": "lucxifvr-dev"
  },
  "spotify": {
   "on": true,
   "url": "https://open.spotify.com/user/31mnqacglt3cawwjqwcy3fjzgbvu",
   "sub": "Mi música"
  },
  "email": {
   "on": true,
   "url": "https://mail.google.com/mail/?view=cm&fs=1&to=666.nwvzy@gmail.com",
   "sub": "Escríbeme un correo"
  }
 }
};

window.SKILL_ICONS={
 "python": "<path d=\"M12 3H9.5A3.5 3.5 0 0 0 6 6.5V9h6M6 9H5.5A3.5 3.5 0 0 0 2 12.5v0A3.5 3.5 0 0 0 5.5 16H8v-2.5A3.5 3.5 0 0 1 11.5 10h4A2.5 2.5 0 0 0 18 7.5v-1A3.5 3.5 0 0 0 14.5 3H12\"/><path d=\"M12 21h2.5a3.5 3.5 0 0 0 3.5-3.5V15h-6M18 15h.5a3.5 3.5 0 0 0 3.5-3.5v0A3.5 3.5 0 0 0 18.5 8H16v2.5a3.5 3.5 0 0 1-3.5 3.5h-4A2.5 2.5 0 0 0 6 16.5v1A3.5 3.5 0 0 0 9.5 21H12\"/><circle cx=\"9.5\" cy=\"5.8\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14.5\" cy=\"18.2\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
 "js": "<path d=\"M8 4H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1\"/><path d=\"M16 4h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1\"/><circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"currentColor\"/>",
 "web": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 8h18\"/><path d=\"M10 12l-2 2 2 2M14 12l2 2-2 2\"/>",
 "java": "<path d=\"M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z\"/><path d=\"M16 11h1.5a2.5 2.5 0 0 1 0 5H16\"/><path d=\"M9 3c-1 1 1 2 0 4M12.5 3c-1 1 1 2 0 4\"/>",
 "cpp": "<path d=\"M12 2l8.66 5v10L12 22l-8.66-5V7z\"/><path d=\"M11.5 9.2a3.2 3.2 0 1 0 0 5.6\"/><path d=\"M14.5 12h3M16 10.5v3\"/>",
 "sql": "<ellipse cx=\"12\" cy=\"5.5\" rx=\"7\" ry=\"2.5\"/><path d=\"M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13\"/><path d=\"M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5\"/>",
 "code": "<path d=\"M16 18l6-6-6-6M8 6l-6 6 6 6\"/>",
 "shield": "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>",
 "terminal": "<path d=\"M4 17l6-6-6-6M12 19h8\"/>",
 "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/><path d=\"M8.5 11a2.5 2.5 0 0 1 2.5-2.5\"/>",
 "users": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14a6.5 6.5 0 0 1 3 6\"/>"
};

window.siteConfig=function(){
    const D=window.SITE_DEFAULTS, C=(window.SITE_CONFIG&&typeof window.SITE_CONFIG==='object')?window.SITE_CONFIG:{};
    const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const url=u=>{u=String(u||'').trim();return /^(https:\/\/[^\s"'<>]+|mailto:[^\s"'<>]+@[^\s"'<>]+)$/i.test(u)?u:'';};
    const color=c=>/^#[0-9a-f]{3,8}$/i.test(String(c||''))?c:'#ff2a2a';
    const arr=(v,d)=>Array.isArray(v)?v:d;
    const out={};
    out.announce={on:!!(C.announce&&C.announce.on),text:esc(C.announce&&C.announce.text),link:url(C.announce&&C.announce.link)};
    out.preview=C.__preview===true;
    out.maintenance={on:!!(C.maintenance&&C.maintenance.on),text:esc((C.maintenance&&C.maintenance.text)||D.maintenance.text)};
    out.lead=typeof C.lead==='string'&&C.lead.trim()?C.lead:D.lead;
    out.leadIsDefault=out.lead===D.lead;
    out.terminal=arr(C.terminal,D.terminal).slice(0,8).map(l=>({cmd:String(l.cmd||'').slice(0,80),out:String(l.out||'').slice(0,120)}));
    out.projects=arr(C.projects,D.projects).slice(0,12).map(p=>({
        title:esc(p.title),tag:esc(p.tag),status:esc(p.status),
        dot:['online','idle','dnd'].includes(p.dot)?p.dot:'online',
        desc:esc(p.desc),link:url(p.link)||null,hue:color(p.hue),
        code:esc(p.code).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
    }));
    out.skills=arr(C.skills,D.skills).slice(0,16).map(k=>({
        name:esc(k.name),pct:Math.max(0,Math.min(100,Number(k.pct)||0)),lvl:esc(k.lvl),color:color(k.color),
        ico:(Object.prototype.hasOwnProperty.call(window.SKILL_ICONS,k.icon)&&window.SKILL_ICONS[k.icon])||window.SKILL_ICONS.code
    }));
    const skill=k=>({name:esc(k.name),pct:Math.max(0,Math.min(100,Number(k.pct)||0)),lvl:esc(k.lvl),color:color(k.color),
        ico:(Object.prototype.hasOwnProperty.call(window.SKILL_ICONS,k.icon)&&window.SKILL_ICONS[k.icon])||window.SKILL_ICONS.code});
    out.areas=arr(C.areas,D.areas).slice(0,8).map(skill);
    out.posts=arr(C.posts,D.posts).filter(p=>p&&p.on!==false&&p.title).slice(0,20).map(p=>({
        title:esc(p.title),tag:esc(p.tag),date:/^\d{4}-\d{2}-\d{2}$/.test(String(p.date||''))?p.date:'',
        body:esc(p.body).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\r?\n/g,'<br>')
    })).sort((a,b)=>b.date.localeCompare(a.date));
    const api=String(window.API_BASE||'');
    out.avatars=arr(C.avatars,D.avatars).slice(0,12).map(a=>{const id=String((a&&a.id)||'');
        if(/^b[0-7]$/.test(id))return{still:'img/avatars/av'+id[1]+'.jpg',anim:'img/avatars/av'+id[1]+'.webp'};
        if(/^u[0-9a-f]{32}$/.test(id)&&api){const b=api+'/avatar/'+id.slice(1);return{still:b+'.jpg',anim:a.anim===true?b+'.webp':null};}
        return null;}).filter(Boolean);
    if(!out.avatars.length)out.avatars=[{still:'img/avatars/av0.jpg',anim:'img/avatars/av0.webp'}];
    out.socials={};
    Object.keys(D.socials).forEach(k=>{
        const s=Object.assign({},D.socials[k],(C.socials||{})[k]||{});
        out.socials[k]={on:s.on!==false,url:url(s.url)||D.socials[k].url,sub:esc(s.sub)};
    });
    return out;
};
