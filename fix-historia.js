// V11 - CONNECT NO EXPLORE + COMENTÁRIOS + PARTILHAR
function arrumarTudo(){
  // 1. BOTÃO CONNECT NO EXPLORE
  document.querySelectorAll('button, a, div').forEach(btn => {
    if(btn.innerText && btn.innerText.trim() === 'Connect' && !btn.dataset.ligado){
      btn.dataset.ligado='sim';
      btn.style.cursor='pointer';
      btn.onclick = function(e){
        e.stopPropagation();
        // Pegar nome da pessoa
        let card = btn.parentElement;
        let nome = 'esta pessoa';
        if(card){
          let t = card.innerText.split('\n')[0];
          if(t) nome = t;
        }
        // Guardar conexão
        let lista = JSON.parse(localStorage.getItem('minhas_conexoes') || '[]');
        if(!lista.includes(nome)) lista.push(nome);
        localStorage.setItem('minhas_conexoes', JSON.stringify(lista));
        // Mudar botão
        btn.innerText = '✅ Conectado';
        btn.style.background = '#008000';
        btn.style.color = 'white';
        alert('✅ Agora estás conectado com ' + nome + '!\n\nTotal: ' + lista.length + ' conexões');
      };
    }
    // Se já conectou antes, mostrar Conectado
    if(btn.innerText && btn.innerText.trim() === 'Connect'){
      let card = btn.parentElement;
      if(card){
        let nome = card.innerText.split('\n')[0];
        let lista = JSON.parse(localStorage.getItem('minhas_conexoes') || '[]');
        if(lista.includes(nome)){
          btn.innerText = '✅ Conectado';
          btn.style.background = '#008000';
          btn.style.color = 'white';
        }
      }
    }
    // 2. BOTÃO FOLLOW - também funciona
    if(btn.innerText && btn.innerText.trim() === 'Follow' && !btn.dataset.ligado){
      btn.dataset.ligado='sim';
      btn.onclick = function(){
        btn.innerText = '✅ Following';
        btn.style.background = '#008000';
        btn.style.color = 'white';
        alert('Agora segues esta pessoa!');
      };
    }
  });
  // 3. COMENTÁRIOS
  document.querySelectorAll('p, div, span').forEach(el => {
    if(el.innerText && el.innerText.trim() === 'Aqui vais poder comentar! 💬' && el.children.length === 0){
      let pai = el.parentElement;
      pai.innerHTML = '<div id="lista-c"></div><input id="inp-c" placeholder="Escreve o teu comentário..." style="width:100%;padding:12px;border:1px solid #ccc;border-radius:10px;margin:10px 0;"><button id="btn-c" style="width:100%;padding:12px;background:#008000;color:white;border:none;border-radius:10px;font-weight:bold;">Enviar Comentário</button>';
      pai.querySelector('#btn-c').onclick = function(){
        let inp = pai.querySelector('#inp-c');
        let lista = pai.querySelector('#lista-c');
        if(inp.value.trim()){
          let d=document.createElement('div');
          d.style.cssText='background:#f0f0f0;padding:8px;border-radius:10px;margin-top:8px;';
          d.innerText='Você: '+inp.value;
          lista.appendChild(d);
          inp.value='';
        }
      };
    }
  });
  // 4. PARTILHAR
  document.querySelectorAll('p, div, span').forEach(el => {
    if(el.innerText && el.innerText.trim() === 'Partilhaste para o mundo! 🌍' && el.children.length === 0){
      el.innerHTML = '<button onclick="if(navigator.share){navigator.share({title:\'AfriRise\',url:location.href})}else{prompt(\'Copia o link:\',location.href)}" style="width:100%;padding:12px;background:#25D366;color:white;border:none;border-radius:10px;font-weight:bold;">📱 Partilhar no WhatsApp</button><button onclick="prompt(\'Copia o link:\',location.href)" style="width:100%;padding:12px;background:#1877F2;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">🔗 Copiar Link</button>';
    }
  });
}
setInterval(arrumarTudo, 800);
