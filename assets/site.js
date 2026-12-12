(()=>{
      const toggle=document.querySelector('.mobile-toggle');
      const nav=document.querySelector('.navlinks');
      toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
      nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));
      const dialog=document.getElementById('imageDialog');
      const dialogImage=document.getElementById('dialogImage');
      const dialogTitle=document.getElementById('dialogTitle');
      const sources={flow:document.querySelector('[data-screenshot="flow"]'),inbox:document.querySelector('[data-screenshot="inbox"]')};
      document.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{const key=button.getAttribute('data-zoom');const img=sources[key];if(!img)return;dialogImage.src=img.currentSrc||img.src;dialogImage.alt=img.alt;dialogTitle.textContent=key==='flow'?'FlowBuilder do Conectaí ampliado':'Atendimentos abertos do Conectaí ampliado';if(typeof dialog.showModal==='function')dialog.showModal();else window.open(dialogImage.src,'_blank','noopener,noreferrer')}));
      document.getElementById('closeDialog')?.addEventListener('click',()=>dialog.close());
      dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
      const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
      if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
    })();
