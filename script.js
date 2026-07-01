// ─── THEME ───
function toggleTheme(){
  const html=document.documentElement;
  const btn=document.getElementById('themeBtn');
  if(html.dataset.theme==='dark'){
    html.dataset.theme='light';
    btn.innerHTML='<i class="fas fa-sun"></i>';
  } else {
    html.dataset.theme='dark';
    btn.innerHTML='<i class="fas fa-moon"></i>';
  }
}

// ─── MOBILE MENU ───
function openMobileMenu(){document.getElementById('mobileMenu').classList.add('open');}
function closeMobileMenu(){document.getElementById('mobileMenu').classList.remove('open');}

// ─── NAV SCROLL ───
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('navbar');
  const btn=document.getElementById('back-top');
  nav.classList.toggle('scrolled',window.scrollY>60);
  btn.classList.toggle('show',window.scrollY>400);
});

// ─── SCROLL REVEAL ───
const revealObserver=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      // Animate skill bars
      e.target.querySelectorAll('.skill-bar-fill').forEach(bar=>{
        bar.style.width=bar.dataset.width+'%';
      });
    }
  });
},{threshold:0.15});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>revealObserver.observe(el));

// Also animate bars on page load if in view
document.addEventListener('DOMContentLoaded',()=>{
  setTimeout(()=>{
    document.querySelectorAll('.skill-bar-fill').forEach(bar=>{
      const parent=bar.closest('.reveal');
      if(parent&&parent.classList.contains('visible')){
        bar.style.width=bar.dataset.width+'%';
      }
    });
  },500);
});

// ─── PROJECT FILTER ───
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    this.classList.add('active');
    const filter=this.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card=>{
      if(filter==='all'||card.dataset.category.includes(filter)){
        card.style.display='flex';
        card.style.opacity='0';
        card.style.transform='translateY(20px)';
        setTimeout(()=>{card.style.opacity='1';card.style.transform='translateY(0)';card.style.transition='all .4s';},50);
      } else {
        card.style.display='none';
      }
    });
  });
});

// ─── 3D TILT ───
document.querySelectorAll('.tilt-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-0.5;
    const y=(e.clientY-r.top)/r.height-0.5;
    card.style.transform=`perspective(1000px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateZ(10px)`;
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
    card.style.transition='transform .5s ease';
  });
});

// ─── PARTICLE CANVAS ───
const canvas=document.getElementById('hero-canvas');
const ctx=canvas.getContext('2d');
let particles=[];
function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}
resize();
window.addEventListener('resize',resize);
class Particle{
  constructor(){this.reset();}
  reset(){
    this.x=Math.random()*canvas.width;
    this.y=Math.random()*canvas.height;
    this.vx=(Math.random()-.5)*.3;
    this.vy=(Math.random()-.5)*.3;
    this.r=Math.random()*2+.5;
    this.alpha=Math.random()*.5+.1;
    this.color=Math.random()>.5?'99,179,237':'124,58,237';
  }
  update(){
    this.x+=this.vx;this.y+=this.vy;
    if(this.x<0||this.x>canvas.width||this.y<0||this.y>canvas.height)this.reset();
  }
  draw(){
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(${this.color},${this.alpha})`;
    ctx.fill();
  }
}
for(let i=0;i<120;i++)particles.push(new Particle());
let mouse={x:canvas.width/2,y:canvas.height/2};
window.addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;});
function animCanvas(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{p.update();p.draw();});
  // Connect nearby particles
  particles.forEach((a,i)=>{
    particles.slice(i+1).forEach(b=>{
      const d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<100){
        ctx.beginPath();
        ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
        ctx.strokeStyle=`rgba(99,179,237,${(1-d/100)*.12})`;
        ctx.lineWidth=.5;ctx.stroke();
      }
    });
  });
  // Mouse interaction
  particles.forEach(p=>{
    const d=Math.hypot(p.x-mouse.x,p.y-mouse.y);
    if(d<120){
      ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mouse.x,mouse.y);
      ctx.strokeStyle=`rgba(124,58,237,${(1-d/120)*.15})`;
      ctx.lineWidth=.5;ctx.stroke();
    }
  });
  requestAnimationFrame(animCanvas);
}
animCanvas();

// ─── TYPEWRITER ───
const titles=['Full Stack Developer','React.js Engineer','Java Developer','Problem Solver','Open Source Enthusiast'];
let ti=0,ci=0,deleting=false;
const titleEl=document.querySelector('.hero-title');
function typeWrite(){
  if(!titleEl)return;
  const cur=titles[ti];
  if(deleting){
    titleEl.textContent='// '+cur.substring(0,ci-1);ci--;
    if(ci===0){deleting=false;ti=(ti+1)%titles.length;setTimeout(typeWrite,500);return;}
  } else {
    titleEl.textContent='// '+cur.substring(0,ci+1);ci++;
    if(ci===cur.length){deleting=true;setTimeout(typeWrite,2000);return;}
  }
  setTimeout(typeWrite,deleting?60:90);
}
typeWrite();

// ─── CONTACT FORM ───
function handleContactSubmit(e){
  const btn=e.target;
  btn.innerHTML='<i class="fas fa-check"></i> Message Sent!';
  btn.style.background='linear-gradient(135deg,#48bb78,#38a169)';
  setTimeout(()=>{
    btn.innerHTML='<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background='';
  },3000);
}

// ─── SMOOTH ACTIVE NAV ───
const sections=document.querySelectorAll('section[id]');
const navLinks=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let current='';
  sections.forEach(s=>{
    if(window.scrollY>=s.offsetTop-120)current=s.id;
  });
  navLinks.forEach(a=>{
    a.style.color=a.getAttribute('href')==='#'+current?'var(--accent)':'';
  });
},{passive:true});