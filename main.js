// Mobile nav toggle and modal behavior
document.addEventListener('DOMContentLoaded',function(){
  const navToggle=document.getElementById('navToggle');
  const mainNav=document.getElementById('mainNav');
  const ctaMain=document.getElementById('ctaMain');
  const ctaTop=document.getElementById('ctaTop');
  const modal=document.getElementById('modal');
  const modalClose=document.getElementById('modalClose');
  const modalBackdrop=document.getElementById('modalBackdrop');
  const modalCancel=document.getElementById('modalCancel');
  const modalForm=document.getElementById('modalForm');

  navToggle && navToggle.addEventListener('click',()=>{
    if(mainNav.style.display==='flex') mainNav.style.display='none';
    else mainNav.style.display='flex';
  });

  function openModal(){
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow='auto';
  }

  [ctaMain, ctaTop].forEach(btn=>{ if(btn) btn.addEventListener('click', openModal) });
  modalClose && modalClose.addEventListener('click', closeModal);
  modalBackdrop && modalBackdrop.addEventListener('click', closeModal);
  modalCancel && modalCancel.addEventListener('click', closeModal);

  modalForm && modalForm.addEventListener('submit', function(e){
    e.preventDefault();
    const email=document.getElementById('emailInput').value;
    // Simple demo feedback
    modalForm.innerHTML = `<p>Thanks — a demo account would be created for <strong>${email}</strong> (not really in this demo).</p><button class="btn btn-ghost" id="modalClose2">Close</button>`;
    const close2=document.getElementById('modalClose2');
    close2 && close2.addEventListener('click', ()=>{ closeModal(); location.reload(); });
  });

  // year update
  const y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
});