
(()=>{
 const template=document.getElementById('eclipse-template');
 const host=document.createElement('dialog');
 host.setAttribute('aria-label','G.ONG 인트로');
 host.className = "eclipse-dialog";
 if(!host.showModal)return;
 const root=host.attachShadow ? document.createElement('div') : null;
 if(!root)return;
 host.append(root);
 const view=root.attachShadow({mode:'open'});
 view.append(template.content.cloneNode(true));
 template.replaceWith(host);
 const main=view.querySelector('main'),skip=view.getElementById('skip'),go=view.getElementById('go');
 function layout(){(matchMedia('(max-aspect-ratio:1/1)').matches?main:view.getElementById('art')).append(skip)}
 layout();addEventListener('resize',layout);
 let busy=false;
 function finish(){
 removeEventListener('resize',layout);
 host.close();host.remove();
 document.documentElement.classList.remove('intro-open');
 document.dispatchEvent(new Event('gong:intro-finished'));
 if(!location.hash)window.scrollTo({top:0,behavior:'instant'});
 document.querySelector('header .logo')?.focus({preventScroll:true});
 }
 host.addEventListener('cancel', e=>{e.preventDefault();finish()});
 skip.addEventListener('click', e=>{e.preventDefault();finish()});
 go.addEventListener('click', e=>{
 e.preventDefault();if(busy)return;busy=true;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return finish();
 main.classList.add('run');
 setTimeout(()=>main.classList.add('out'),370);
 setTimeout(finish,1550)
 });
 host.showModal();document.documentElement.classList.add('intro-open');
})();
