function mostrarHistoriaComFoto(){
  let h = JSON.parse(localStorage.getItem('stories') || '[]');
  let u = h[h.length-1];
  if(!u) return;
  let src = u.img || u.foto || u.image || u.photo;
  if(!src) return;
  let t = document.querySelector('.story-modal h2');
  if(t && !document.querySelector('#foto-historia')){
    let d = document.createElement('div');
    d.id='foto-historia';
    d.innerHTML='<img src="'+src+'" style="width:100%;max-height:350px;object-fit:cover;border-radius:15px;margin-bottom:10px;">';
    t.after(d);
  }
}
setTimeout(mostrarHistoriaComFoto, 500);
