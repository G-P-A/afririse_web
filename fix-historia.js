// V9 - Esconder foto do lado direito quando for Partilhar / Comentários
function arrumarTudo(){
  // Achar todos os pop-ups
  document.querySelectorAll('div').forEach(modal => {
    let txt = modal.innerText || '';
    // Só pegar o pop-up grande que tem OK + Voltar
    if(txt.includes('OK') && txt.includes('Voltar') && modal.children.length >= 2){
      let ePartilhar = txt.includes('Partilhar') && !txt.includes('Partilhar no WhatsApp');
      let eComentarios = txt.includes('Comentários');
      // PARTILHAR - trocar texto
      if(ePartilhar){
        modal.querySelectorAll('img').forEach(img => {
          // Não esconder o globinho, só a foto grande
          if(img.width > 100 || img.clientWidth > 100) img.style.display='none';
        });
        modal.querySelectorAll('p, div').forEach(el => {
          if(el.innerText && el.innerText.trim() === 'Partilhaste para o mundo! 🌍' && !el.dataset.feito){
            el.dataset.feito='sim';
            el.innerHTML = '<button onclick="if(navigator.share){navigator.share({title:\'AfriRise\',url:location.href})}else{prompt(\'Copia o link:\',location.href)}" style="width:100%;padding:12px;background:#25D366;color:white;border:none;border-radius:10px;font-weight:bold;">📱 Partilhar no WhatsApp</button><button onclick="prompt(\'Copia o link:\',location.href)" style="width:100%;padding:12px;background:#1877F2;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">🔗 Copiar Link</button>';
          }
        });
      }
      // COMENTÁRIOS - esconder foto grande
      if(eComentarios){
        modal.querySelectorAll('img').forEach(img => {
          if(img.width > 100 || img.clientWidth > 100) img.style.display='none';
        });
      }
      // HISTÓRIA - mostrar foto
      if(txt.includes('História de')){
        modal.querySelectorAll('img').forEach(img => {
          if(img.width > 100 || img.clientWidth > 100) img.style.display='block';
        });
      }
    }
  });
  // TERMOS - botão aceitar
  document.querySelectorAll('div').forEach(d => {
    if(d.innerText && d.innerText.trim().startsWith('AfriRise é um lugar seguro') && d.children.length < 4 && d.innerText.length < 500){
      if(localStorage.getItem('termos_aceites')==='sim') d.style.display='none';
      else if(!d.querySelector('#btn-aceitei')){
        let b=document.createElement('button');
        b.id='btn-aceitei'; b.innerText='✅ Já Li e Aceito - Não Mostrar Mais';
        b.style.cssText='width:100%;padding:12px;background:#008000;color:white;border:none;border-radius:10px;margin-top:10px;font-weight:bold;';
        b.onclick=function(){ localStorage.setItem('termos_aceites','sim'); d.style.display='none'; };
        d.appendChild(b);
      }
    }
  });
}
setInterval(arrumarTudo, 500);
