// V8 - Pelo texto, não pelo título
function arrumarTudo(){
  // HISTÓRIA - procurar texto "História com foto"
  document.querySelectorAll('div').forEach(d => {
    if(d.innerText && d.innerText.includes('História com foto') && !d.querySelector('#foto-historia') && d.children.length < 5){
      let foto = localStorage.getItem('ultima_foto_historia');
      if(foto){
        let img = document.createElement('img');
        img.id='foto-historia';
        img.src=foto;
        img.style.cssText='width:100%;max-height:350px;object-fit:cover;border-radius:15px;margin:10px 0;';
        d.appendChild(img);
      }
    }
  });
  // COMENTÁRIOS - procurar texto "Aqui vais poder comentar"
  document.querySelectorAll('div, p').forEach(d => {
    if(d.innerText && d.innerText.trim() === 'Aqui vais poder comentar! 💬' && !d.dataset.feito){
      d.dataset.feito='sim';
      d.innerHTML = '<div id="lista-comentarios"></div><input id="input-comentario" placeholder="Escreve aqui..." style="width:100%;padding:12px;border:1px solid #ccc;border-radius:10px;margin-top:10px;"><button id="btn-comentar" style="width:100%;padding:12px;background:#008000;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">Enviar Comentário</button>';
      let btn = d.querySelector('#btn-comentar');
      btn.onclick = function(){
        let inp = d.querySelector('#input-comentario');
        let lista = d.querySelector('#lista-comentarios');
        if(inp.value.trim()){
          let x = document.createElement('div');
          x.style.cssText='background:#f0f0f0;padding:8px;border-radius:10px;margin-top:8px;';
          x.innerText='Você: '+inp.value;
          lista.appendChild(x);
          inp.value='';
        }
      };
    }
  });
  // TERMOS - procurar quadrado verde
  document.querySelectorAll('div').forEach(d => {
    if(d.innerText && d.innerText.includes('AfriRise é um lugar seguro') && d.children.length < 4 && d.innerText.length < 500){
      if(localStorage.getItem('termos_aceites')==='sim'){
        d.style.display='none';
      } else if(!d.querySelector('#btn-aceitei')){
        let b = document.createElement('button');
        b.id='btn-aceitei';
        b.innerText='✅ Já Li e Aceito - Não Mostrar Mais';
        b.style.cssText='width:100%;padding:12px;background:#008000;color:white;border:none;border-radius:10px;margin-top:10px;font-weight:bold;';
        b.onclick = function(){ localStorage.setItem('termos_aceites','sim'); d.style.display='none'; alert('Obrigado!'); };
        d.appendChild(b);
      }
    }
  });
  // PARTILHAR - já está bom, só esconder foto
  document.querySelectorAll('div').forEach(d => {
    if(d.innerText && d.innerText.includes('Partilhar no WhatsApp')){
      d.querySelectorAll('img').forEach(i=> i.style.display='none');
    }
  });
}
setInterval(arrumarTudo, 500);
