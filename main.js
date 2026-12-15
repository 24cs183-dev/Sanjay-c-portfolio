(function(){
var ld=document.getElementById('loader');
function hide(){ld.classList.add('off')}
window.addEventListener('load',function(){setTimeout(hide,500)});setTimeout(hide,2500);
var bg=document.getElementById('bg'),lk=document.getElementById('lk');
function tog(o){lk.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)}
bg.addEventListener('click',function(){tog(!lk.classList.contains('open'))});
lk.addEventListener('click',function(e){if(e.target.tagName==='A')tog(false)});
var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
rv.forEach(function(el){io.observe(el)});
var links=[].slice.call(lk.querySelectorAll('a'));
var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(function(s){so.observe(s)});
}else{rv.forEach(function(el){el.classList.add('in')})}
document.getElementById('cf').addEventListener('submit',function(e){
e.preventDefault();var f=e.target;
var body='Name: '+f.n.value+'\nEmail: '+f.e.value+'\n\n'+f.m.value;
window.location.href='mailto:sansanjay415@gmail.com?subject='+encodeURIComponent(f.s.value)+'&body='+encodeURIComponent(body);
});
})();

(function(){
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var pr=document.getElementById('prog'),tp=document.getElementById('top');
function sc(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;pr.style.width=(m>0?h.scrollTop/m*100:0)+'%';tp.classList.toggle('show',h.scrollTop>600)}
window.addEventListener('scroll',sc,{passive:true});sc();
tp.addEventListener('click',function(){window.scrollTo({top:0,behavior:rm?'auto':'smooth'})});
var R=['Data Science & Machine Learning','Exploratory Data Analysis','Data Visualization with Power BI','Ethical Hacking fundamentals'],ty=document.getElementById('ty');
if(ty){if(rm){ty.textContent=R[0]}else{var i=0,j=0,del=false;(function tick(){var w=R[i];ty.textContent=w.slice(0,j);if(!del&&j===w.length){del=true;return setTimeout(tick,1600)}if(del&&j===0){del=false;i=(i+1)%R.length}j+=del?-1:1;setTimeout(tick,del?28:65)})()}}
var cs=document.querySelectorAll('[data-count]');
function run(el){var n=+el.dataset.count;if(rm){el.textContent=n;return}var s=null;(function f(t){s=s||t;var p=Math.min((t-s)/1000,1);el.textContent=Math.round(n*p);if(p<1)requestAnimationFrame(f)})(performance.now())}
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){run(x.target);o.unobserve(x.target)}})});cs.forEach(function(c){o.observe(c)})}else cs.forEach(run);
var fb=document.querySelectorAll('.filters button'),ps=document.querySelectorAll('.proj');
fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.classList.toggle('on',x===b)});ps.forEach(function(p){p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f)})})});
})();