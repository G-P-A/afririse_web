// V7 - SEGURO - Mostra tudo de volta
document.querySelectorAll('div').forEach(d => { d.style.display = ''; });

function arrumarTudo(){
  // 1. TERMOS - só esconder o quadradinho pequeno, não a página!
  if(localStorage.getItem('termos_aceites')==='sim'){
    document.querySelectorAll('div').forEach(d => {
      // Só esconder se for quadrado PEQUENO e tiver esse texto no início
      if(d.innerText && d.innerText.trim().startsWith('AfriRise é um lugar seguro') && d.querySelectorAll('div').length < 3){
        d.style.display='none';
      }
    });
  } else {
    document.querySelectorAll('div').forEach(d => {
      if(d.innerText && d.innerText.trim().startsWith('AfriRise é um lugar seguro') && d.querySelectorAll('div').length < 3 && !d.querySelector('#btn-aceitei')){
        let b = document.createElement('button');
        b.id='btn-aceitei';
        b.innerText='✅ Já Li e Aceito - Não Mostrar Mais';
        b.style.cssText='width:100%;padding:12px;background:#008000;color:white;border:none;border-radius:10px;margin-top:10px;font-weight:bold;';
        b.onclick = function(){
          localStorage.setItem('termos_aceites','sim');
          d.style.display='none';
        };
        d.appendChild(b);
      }
    });
  }
  // 2. PARTILHAR
  document.querySelectorAll('h2, h3').forEach(t=>{
    let caixa = t.parentElement; if(!caixa) return;
    if(t.innerText.trim() === 'Partilhar'){
      caixa.querySelectorAll('img').forEach(img=> img.style.display='none');
      let p = caixa.querySelector('p');
      if(p && !p.innerText.includes('WhatsApp')){
        p.innerHTML = '<button onclick="if(navigator.share){navigator.share({title:\'AfriRise\',url:location.href})}else{prompt(\'Copia o link:\',location.href)}" style="width:100%;padding:12px;background:#25D366;color:white;border:none;border-radius:10px;font-weight:bold;">📱 Partilhar no WhatsApp</button><button onclick="prompt(\'Copia o link:\',location.href)" style="width:100%;padding:12px;background:#1877F2;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">🔗 Copiar Link</button>';
      }
    }
    if(t.innerText.trim() === 'Comentários'){
      caixa.querySelectorAll('img').forEach(img=> img.style.display='none');
    }
  });
}
setInterval(arrumarTudo, 500);
