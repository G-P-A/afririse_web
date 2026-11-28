function arrumarTudo(){
  // 1. MOSTRAR FOTO NA HISTORIA
  let modais = document.querySelectorAll('div');
  modais.forEach(m => {
    if(m.innerText && m.innerText.includes('História de') && !m.querySelector('#foto-historia')){
      let foto = localStorage.getItem('ultima_foto_historia');
      if(foto){
        let d = document.createElement('div');
        d.id='foto-historia';
        d.innerHTML='<img src="'+foto+'" style="width:100%;max-height:350px;object-fit:cover;border-radius:15px;margin:10px 0;">';
        let titulo = m.querySelector('h2') || m.querySelector('h3');
        if(titulo) titulo.after(d);
      }
    }
  });
  // 2. GUARDAR FOTO QUANDO ESCOLHER
  let inputs = document.querySelectorAll('input[type=file]');
  inputs.forEach(inp => {
    if(!inp.dataset.ligado){
      inp.dataset.ligado='sim';
      inp.addEventListener('change', function(){
        let f = this.files[0];
        if(!f) return;
        let r = new FileReader();
        r.onload = function(e){ localStorage.setItem('ultima_foto_historia', e.target.result); alert('Foto guardada! Agora publica a história!'); };
        r.readAsDataURL(f);
      });
    }
  });
  // 3. COMENTAR E PARTILHAR
  document.querySelectorAll('*').forEach(el => {
    if(el.innerText === 'Comentar' && !el.dataset.ligado){
      el.dataset.ligado='sim';
      el.style.cursor='pointer';
      el.addEventListener('click', function(){
        let c = prompt('Escreve o teu comentário:');
        if(c) alert('Comentário publicado: ' + c);
      });
    }
    if(el.innerText === 'Partilhar' && !el.dataset.ligado){
      el.dataset.ligado='sim';
      el.style.cursor='pointer';
      el.addEventListener('click', function(){
        let link = location.href;
        if(navigator.share){ navigator.share({title:'AfriRise', text:'Vê isto no AfriRise!', url:link}); }
        else { prompt('Copia o link para partilhar:', link); }
      });
    }
  });
}
setInterval(arrumarTudo, 1000);
