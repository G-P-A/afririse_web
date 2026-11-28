function arrumarTudo(){
  // Limpar fotos erradas
  document.querySelectorAll('#foto-historia').forEach(f=>{
    let titulo = f.closest('div')?.querySelector('h2')?.innerText || '';
    if(!titulo.startsWith('História de')){
      f.remove();
    }
  });
  // Só meter foto se for mesmo História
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
  });
  // Guardar foto só na história
  let inputs = document.querySelectorAll('input[type=file]');
  inputs.forEach(inp => {
    if(!inp.dataset.ligado){
      inp.dataset.ligado='sim';
      inp.addEventListener('change', function(){
        let f = this.files[0];
        if(!f) return;
        let r = new FileReader();
        r.onload = function(e){ localStorage.setItem('ultima_foto_historia', e.target.result); };
        r.readAsDataURL(f);
      });
    }
  });
  // Comentários e Partilhar - sem foto
  document.querySelectorAll('button, div, span, a').forEach(el => {
    if(el.children.length === 0 && el.innerText === 'Comentar' && !el.dataset.ligado){
      el.dataset.ligado='sim';
      el.style.cursor='pointer';
      el.addEventListener('click', function(e){
        e.stopPropagation();
        let c = prompt('Escreve o teu comentário:');
        if(c) alert('Comentário publicado: ' + c);
      });
    }
    if(el.children.length === 0 && el.innerText === 'Partilhar' && !el.dataset.ligado){
      el.dataset.ligado='sim';
      el.style.cursor='pointer';
      el.addEventListener('click', function(e){
        e.stopPropagation();
        let link = location.href;
        if(navigator.share){ navigator.share({title:'AfriRise', text:'Vê isto no AfriRise!', url:link}); }
        else { prompt('Copia o link para partilhar:', link); }
      });
    }
  });
}
setInterval(arrumarTudo, 1000);
