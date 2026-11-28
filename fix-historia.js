function arrumarTudo(){
  // Foto só na História
  let titulos = document.querySelectorAll('h2, h3');
  titulos.forEach(t => {
    if(t.innerText.startsWith('História de')){
      let caixa = t.parentElement;
      if(caixa && !caixa.querySelector('#foto-historia')){
        let foto = localStorage.getItem('ultima_foto_historia');
        if(foto){
          let d = document.createElement('div');
          d.id='foto-historia';
          d.innerHTML='<img src="'+foto+'" style="width:100%;max-height:350px;object-fit:cover;border-radius:15px;margin:10px 0;">';
          t.after(d);
        }
      }
    }
    // Comentários de verdade
    if(t.innerText === 'Comentários' && !t.dataset.feito){
      t.dataset.feito='sim';
      let caixa = t.parentElement;
      let texto = caixa.querySelector('p');
      if(texto) texto.innerHTML = '<b>Comentários:</b><div id="lista-comentarios"></div><input id="input-comentario" placeholder="Escreve aqui..." style="width:100%;padding:12px;border:1px solid #ccc;border-radius:10px;margin-top:10px;"><button id="btn-comentar" style="width:100%;padding:12px;background:#008000;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">Enviar Comentário</button>';
      let btn = caixa.querySelector('#btn-comentar');
      if(btn){
        btn.onclick = function(){
          let inp = caixa.querySelector('#input-comentario');
          let lista = caixa.querySelector('#lista-comentarios');
          if(inp.value.trim()){
            let div = document.createElement('div');
            div.style.cssText='background:#f0f0f0;padding:8px;border-radius:10px;margin-top:8px;';
            div.innerText = 'Você: ' + inp.value;
            lista.appendChild(div);
            inp.value='';
          }
        };
      }
    }
    // Partilhar de verdade
    if(t.innerText === 'Partilhar' && !t.dataset.feito){
      t.dataset.feito='sim';
      let caixa = t.parentElement;
      let texto = caixa.querySelector('p');
      if(texto) texto.innerHTML = '<button onclick="if(navigator.share){navigator.share({title:\'AfriRise\',url:location.href})}else{prompt(\'Copia o link:\',location.href)}" style="width:100%;padding:12px;background:#25D366;color:white;border:none;border-radius:10px;margin-top:5px;font-weight:bold;">📱 Partilhar no WhatsApp / Telefone</button><button onclick="prompt(\'Copia o link:\',location.href)" style="width:100%;padding:12px;background:#1877F2;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">🔗 Copiar Link</button>';
    }
  });
  // Guardar foto história
  document.querySelectorAll('input[type=file]').forEach(inp => {
    if(!inp.dataset.ligado){
      inp.dataset.ligado='sim';
      inp.addEventListener('change', function(){
        let f = this.files[0]; if(!f) return;
        let r = new FileReader();
        r.onload = function(e){ localStorage.setItem('ultima_foto_historia', e.target.result); };
        r.readAsDataURL(f);
      });
    }
  });
}
setInterval(arrumarTudo, 1000);
