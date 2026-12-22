const wrap=document.querySelector('.envelope-wrap');
const envelope=document.querySelector('.envelope');
function setEnvelope(open){wrap.classList.toggle('open',open);envelope.setAttribute('aria-expanded',String(open))}
envelope.addEventListener('click',()=>setEnvelope(true));
document.querySelector('.close').addEventListener('click',()=>setEnvelope(false));
document.querySelector('.sender').addEventListener('submit',event=>{
  event.preventDefault();
  const input=event.currentTarget.querySelector('input');
  if(!input.value.trim())return;
  const note=document.createElement('span');
  note.textContent=input.value.trim();
  note.style.top=`${14+Math.random()*68}%`;
  note.style.left=`${4+Math.random()*80}%`;
  note.style.zIndex='9';
  note.style.setProperty('--speed','4.6s');
  document.querySelector('.guestbook').append(note);
  input.value='';
});
