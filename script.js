const root=document.documentElement;
const saved=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
root.dataset.theme=saved;
document.getElementById('theme').onclick=()=>{
  const t=root.dataset.theme==='dark'?'light':'dark';
  root.dataset.theme=t;localStorage.setItem('theme',t);
};
document.getElementById('y').textContent=new Date().getFullYear();
