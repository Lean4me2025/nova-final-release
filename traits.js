async function loadTraits(){
  let res = await fetch('traitdata.json');
  let traits = await res.json();
  let container = document.getElementById('traits-container');
  traits.forEach((trait,i)=>{
    let div = document.createElement('div');
    div.className='trait';
    div.innerText = trait.name;
    div.onclick = ()=> div.classList.toggle('selected');
    container.appendChild(div);
  });
}
window.onload = loadTraits;
function submitTraits(){
  window.location.href='results.html';
}