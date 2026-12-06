(function(){
    var root=document.documentElement,lang='es',theme='dark';
    try{lang=localStorage.getItem('lang')==='en'?'en':'es';theme=localStorage.getItem('theme')==='light'?'light':'dark';}catch(e){}
    var TITLES={es:'Privacidad y aviso legal | .lucxifvr_',en:'Privacy & legal notice | .lucxifvr_'};
    function setLang(l){
        lang=l;root.lang=l;document.title=TITLES[l];
        try{localStorage.setItem('lang',l);}catch(e){}
        var b=document.querySelectorAll('[data-set-lang]');
        for(var i=0;i<b.length;i++)b[i].setAttribute('aria-pressed',b[i].getAttribute('data-set-lang')===l?'true':'false');
    }
    function setTheme(t){
        theme=t;if(t==='light')root.setAttribute('data-theme','light');else root.removeAttribute('data-theme');
        try{localStorage.setItem('theme',t);}catch(e){}
    }
    root.lang=lang;setTheme(theme);
    document.addEventListener('DOMContentLoaded',function(){
        setLang(lang);
        var b=document.querySelectorAll('[data-set-lang]');
        for(var i=0;i<b.length;i++)b[i].addEventListener('click',function(){setLang(this.getAttribute('data-set-lang'));});
        document.getElementById('themeBtn').addEventListener('click',function(){setTheme(theme==='light'?'dark':'light');});
    });
})();
