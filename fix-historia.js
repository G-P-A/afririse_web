function arrumarTudo(){
  // 1. ESCONDER RETÂNGULO DOS TERMOS SE JÁ TEM CONTA
  let temConta = localStorage.getItem('afririse_conta') || localStorage.getItem('afririse_user') || localStorage.getItem('usuario') || localStorage.getItem('user');
  // Se já clicou em Criar Conta, consideramos que aceitou
  document.querySelectorAll('div').forEach(d => {
    if(d.innerText && d.innerText.includes('AfriRise é um lugar seguro')){
      if(temConta || localStorage.getItem('termos_aceites')==='sim'){
        d.style.display='none';
      } else {
        // Adicionar botão "Já Aceitei" só 1 vez
        if(!d.querySelector('#btn-aceitei')){
          let b = document.createElement('button');
          b.id='btn-aceitei';
          b.innerText='✅ Já Li e Aceito - Não Mostrar Mais';
          b.style.cssText='width:100%;padding:12px;background:#008000;color:white;border:none;border-radius:10px;margin-top:10px;font-weight:bold;';
          b.onclick = function(){
            localStorage.setItem('termos_aceites','sim');
            d.style.display='none';
            alert('Obrigado! Termos aceites!');
          };
          d.appendChild(b);
        }
      }
    }
  });
  // Quando clicar em Criar Conta, guardar que aceitou
  document.querySelectorAll('button, a, div').forEach(el=>{
    if(el.innerText && el.innerText.includes('Criar Conta') && !el.dataset.ligado){
      el.dataset.ligado='sim';
      el.addEventListener('click', ()=>{ localStorage.setItem('termos_aceites','sim'); localStorage.setItem('afririse_conta','sim'); });
    }
  });
  // 2. PARTILHAR - SEM FOTO E COM BOTÕES DE VERDADE
  document.querySelectorAll('h2, h3').forEach(t=>{
    let caixa = t.parentElement; if(!caixa) return;
    if(t.innerText.trim() === 'Partilhar'){
      caixa.querySelectorAll('img').forEach(img=> img.style.display='none');
      let p = caixa.querySelector('p');
      if(p && !p.innerText.includes('WhatsApp')){
        p.innerHTML = '<button onclick="if(navigator.share){navigator.share({title:\'AfriRise\',text:\'Vê isto no AfriRise!\',url:location.href})}else{prompt(\'Copia o link:\',location.href)}" style="width:100%;padding:12px;background:#25D366;color:white;border:none;border-radius:10px;font-weight:bold;">📱 Partilhar no WhatsApp</button><button onclick="prompt(\'Copia o link:\',location.href)" style="width:100%;padding:12px;background:#1877F2;color:white;border:none;border-radius:10px;margin-top:8px;font-weight:bold;">🔗 Copiar Link</button><p style="text-align:center;margin-top:8px;color:#666;">Escolhe onde queres partilhar!</p>';
      }
    }
    if(t.innerText.trim() === 'Comentários'){
      caixa.querySelectorAll('img').forEach(img=> img.style.display='none');
    }
    if(t.innerText.startsWith('História de')){
      caixa.querySelectorAll('img').forEach(img=> img.style.display='block');
    }
  });
}
setInterval(arrumarTudo, 500);
