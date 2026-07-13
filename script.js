document.addEventListener('DOMContentLoaded',()=>{
  // set year
  const y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();

  // nav toggle
  const toggle=document.querySelector('.nav-toggle');
  const navList=document.querySelector('.nav-list');
  if(toggle && navList){
    toggle.addEventListener('click',()=>{
      const shown = navList.style.display === 'flex';
      navList.style.display = shown ? 'none' : 'flex';
    });
  }

  // simple contact form stub
  const form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      alert('Thanks — form stub. Replace with real backend or email integration.');
      form.reset();
    });
  }
});
