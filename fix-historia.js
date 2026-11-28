function arrumarTudo(){
  document.querySelectorAll('h2, h3').forEach(t => {
    let caixa = t.parentElement;
    if(!caixa) return;
    // 1. SE FOR COMENTÁRIOS OU PARTILHAR - ESCONDER FOTO
    if(t.innerText === 'Comentários' || t.innerText === 'Partilhar'){
      caixa.querySelectorAll('img').forEach(img => {
        img.style.display = 'none';
      });
      // Meter comentário de verdade só 1 vez
      if(t.innerText === 'Comentários' && !t.dataset.feito){
        t.dataset.feito='sim';
        let texto = caixa.querySelector('p');
        if(texto) texto.innerHTML = '<div id="lista-comentarios"></div><input id="input-comentario" placeholder="Escreve aqui..." style="width:100%;padding:12px;border:1px solid #ccc;border-radius:10px;margin-top:10px;"><button id="btn-comentar" style="width:100%;padding:12px;background:#008000;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">Enviar Comentário</button>';
        let btn = caixa.querySelector('#btn-comentar');
        if(btn) btn.onclick = function(){
          let inp = caixa.querySelector('#input-comentario');
          let lista = caixa.querySelector('#lista-comentarios');
          if(inp.value.trim()){
            let d = document.createElement('div');
            d.style.cssText='background:#f0f0f0;padding:8px;border-radius:10px;margin-top:8px;';
            d.innerText = 'Você: ' + inp.value;
            lista.appendChild(d);
            inp.value='';
          }
        };
      }
      if(t.innerText === 'Partilhar' && !t.dataset.feito){
        t.dataset.feito='sim';
        let texto = caixa.querySelector('p');
        if(texto) texto.innerHTML = '<button onclick="if(navigator.share){navigator.share({title:\'AfriRise\',url:location.href})}else{prompt(\'Copia o link:\',location.href)}" style="width:100%;padding:12px;background:#25D366;color:white;border:none;border-radius:10px;font-weight:bold;">📱 Partilhar no WhatsApp</button><button onclick="prompt(\'Copia o link:\',location.href)" style="width:100%;padding:12px;background:#1877F2;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">🔗 Copiar Link</button>';
      }
    }
    // 2. SE FOR HISTÓRIA - MOSTRAR FOTO
    if(t.innerText.startsWith('História de')){
      caixa.querySelectorAll('img').forEach(img => { img.style.display = 'block'; });
      if(!caixa.querySelector('#foto-historia')){
        let foto = localStorage.getItem('ultima_foto_historia');
        if(foto && !caixa.querySelector('img')){
          let d = document.createElement('div');
          d.id='foto-historia';
          d.innerHTML='<img src="'+foto+'" style="width:100%;max-height:350px;object-fit:cover;border-radius:15px;margin:10px 0;">';
          t.after(d);
        }
      }
    }
  });
}
setInterval(arrumarTudo, 500);
