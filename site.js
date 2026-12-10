{
const lb=document.createElement('dialog');lb.className='lb';
lb.innerHTML='<button class="btn" type="button">Close</button><img alt="">';
document.body.appendChild(lb);
const big=lb.querySelector('img');
lb.querySelector('button').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
document.querySelectorAll('.shot').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');big.src=i.dataset.full||i.src;big.alt=i.alt;try{lb.showModal()}catch(e){}}));
document.querySelectorAll('[data-seg]').forEach(g=>{const bs=g.querySelectorAll('button');const img=document.getElementById(g.dataset.seg);
bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));img.src=b.dataset.src;img.alt=b.dataset.alt}))});
const c=document.getElementById('copy');
if(c)c.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('stela.kichukova@gmail.com');c.textContent='Email copied'}catch(e){c.textContent='Select the address above'}setTimeout(()=>{c.textContent='Copy email'},2500)});
}
