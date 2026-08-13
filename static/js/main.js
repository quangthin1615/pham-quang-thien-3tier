
(function(){
  const input=document.getElementById('search');
  const links=[...document.querySelectorAll('#nav a')];
  if(!input) return;
  input.addEventListener('input', function(){
    const q=this.value.toLowerCase().trim();
    links.forEach(a=>{
      const hit=!q || a.textContent.toLowerCase().includes(q);
      a.style.display=hit?'block':'none';
    });
  });
})();
