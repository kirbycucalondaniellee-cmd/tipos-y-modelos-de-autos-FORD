// Texto tipo robot escribiendo
const frases=["Potencia, historia y velocidad americana","Escaneando modelos deportivos...","Mustang GT listo para arrancar 🏁"];
let f=0,c=0,borrando=false;
const caja=document.getElementById('texto-maquina');
function escribir(){
  const texto=frases[f];
  caja.textContent=texto.slice(0,c);
  if(!borrando){c++; if(c>texto.length){borrando=true; return setTimeout(escribir,1400);}}
  else{c--; if(c===0){borrando=false; f=(f+1)%frases.length;}}
  setTimeout(escribir,borrando?35:65);
}
escribir();

// Luz que sigue el mouse en el header
document.querySelector('.header').addEventListener('pointermove',e=>{
  e.currentTarget.style.setProperty('--x',e.offsetX+'px');
});

// Saludo
const titulo=document.getElementById('titulo-saludo');
const inputNombre=document.getElementById('input-nombre');
const mensaje=document.getElementById('mensaje-saludo');
document.getElementById('btn-saludar').addEventListener('click',()=>{
  const nombre=inputNombre.value.trim();
  if(nombre){titulo.textContent='Hola, '+nombre+'! Bienvenido al mundo Ford';mensaje.textContent='Sistema: usuario '+nombre+' identificado 🤖';inputNombre.value='';}
  else mensaje.textContent='Escribe tu nombre primero';
});

// Favoritos
let totalFavoritos=0;
const spanFavoritos=document.getElementById('favoritos');
document.querySelectorAll('.btn-like').forEach(boton=>{
  let likes=0;
  boton.addEventListener('click',e=>{e.stopPropagation();likes++;totalFavoritos++;boton.querySelector('.contador').textContent=likes;spanFavoritos.textContent='Favoritos: '+totalFavoritos;});
});

// Cotizar
document.querySelectorAll('.btn-cotizar').forEach(boton=>{
  boton.addEventListener('click',e=>{
    e.stopPropagation();
    alert('¡Excelente elección! 🔥\nQuieres cotizar el: '+boton.closest('.tarjeta').dataset.nombre);
  });
});

// Filtros + buscador arreglados
const buscador=document.getElementById('buscador');
document.querySelectorAll('[data-filtro]').forEach(boton=>{
  boton.addEventListener('click',()=>{
    document.querySelectorAll('[data-filtro]').forEach(b=>b.classList.remove('activo'));
    boton.classList.add('activo');
    buscador.value='';
    const filtro=boton.dataset.filtro;
    document.querySelectorAll('.tarjeta').forEach(t=>{t.style.display=(filtro==='todos'||t.classList.contains(filtro))?'block':'none';});
  });
});
buscador.addEventListener('input',e=>{
  const texto=e.target.value.toLowerCase();
  document.querySelectorAll('.tarjeta').forEach(t=>{t.style.display=t.dataset.nombre.toLowerCase().includes(texto)?'block':'none';});
});

// Modo claro / oscuro
const btnModo=document.getElementById('btn-modo');
btnModo.addEventListener('click',()=>{
  document.body.classList.toggle('modo-claro');
  btnModo.textContent=document.body.classList.contains('modo-claro')?'Modo Oscuro':'Modo Claro';
});

// Tarjetas que se mueven en 3D
document.querySelectorAll('.tarjeta').forEach(t=>{
  t.addEventListener('pointermove',e=>{
    const r=t.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    t.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-8px)`;
  });
  t.addEventListener('pointerleave',()=>t.style.transform='');
});

// Modal
const modal=document.getElementById('modal');
document.querySelectorAll('.tarjeta').forEach(tarjeta=>{
  tarjeta.addEventListener('click',()=>{
    document.getElementById('modal-titulo').textContent=tarjeta.dataset.nombre;
    document.getElementById('modal-texto').textContent=tarjeta.dataset.info;
    modal.style.display='flex';
  });
});
document.getElementById('cerrar-modal').addEventListener('click',()=>modal.style.display='none');
modal.addEventListener('click',e=>{if(e.target===modal)modal.style.display='none';});

// Quiz
document.querySelectorAll('.quiz-opcion').forEach(boton=>{
  boton.addEventListener('click',()=>{
    const ok=boton.dataset.correcta==='true';
    document.getElementById('resultado-quiz').textContent=ok?'Correcto! Eres un experto Ford 🤖':'Ups, intenta de nuevo';
    boton.style.background=ok?'#22c55e':'#ef4444';boton.style.color='white';
  });
});