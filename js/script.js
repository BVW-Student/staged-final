var TABS=[["home","Home"],["inspiration","Inspiration"],["moodboards","Moodboards"],["compare","Compare"],["budget","Budget"],["guests","Guests"]];
var $=function(i){return document.getElementById(i)};
var tb=$('tabs');
tb.innerHTML=TABS.map(function(t){return '<button role="tab" data-t="'+t[0]+'">'+t[1]+'</button>'}).join('');
function route(){
  var h=location.hash.slice(1);if(!TABS.some(function(t){return t[0]===h}))h='home';
  TABS.forEach(function(t){$('p-'+t[0]).hidden=t[0]!==h});
  tb.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.t===h)});
}
tb.addEventListener('click',function(e){var t=e.target.dataset.t;if(t)location.hash=t});
window.addEventListener('hashchange',route);

/* photo stand-ins: swap the svg for an <img> when real photos are supplied */
var P=[
 {
  "n": "Hilltop rose ceremony arch",
  "k": "Ceremony",
  "c": [
   "#e8c4c0",
   "#6f8f55",
   "#d9a77a"
  ],
  "t": [
   "Floral ceremony arch",
   "Aisle rose clusters",
   "Cane-back ceremony chairs"
  ],
  "p": [
   2400,
   650,
   14
  ],
  "w": [
   "Maple & Vine Florals",
   "Petal Post",
   "Event Seat Co."
  ],
  "img": "images/photo-01.jpg"
 },
 {
  "n": "Autumn harvest tablescape",
  "k": "Dinner",
  "c": [
   "#c8642b",
   "#24325a",
   "#e9dfd0"
  ],
  "t": [
   "Buffalo-check fringe placemats",
   "Navy napkins with feather accents",
   "Velvet pumpkins and pillar candle"
  ],
  "p": [
   12,
   6,
   18
  ],
  "w": [
   "Home & Hearth",
   "Linen Loft",
   "Wick & Wander"
  ],
  "img": "images/photo-02.jpg"
 },
 {
  "n": "Blush and cream bouquet",
  "k": "Florals",
  "c": [
   "#f1d9cf",
   "#f4efe6",
   "#7f9c7a"
  ],
  "t": [
   "Rose and lisianthus bouquet",
   "Eucalyptus and dusty miller",
   "Kraft and tissue wrap with ribbon"
  ],
  "p": [
   165,
   24,
   15
  ],
  "w": [
   "Petal Post",
   "Maple & Vine Florals",
   "Ribbon Room"
  ],
  "img": "images/photo-03.jpg"
 },
 {
  "n": "Candlelit greenhouse reception",
  "k": "Reception",
  "c": [
   "#c99a5b",
   "#3f4a2e",
   "#f1e3cc"
  ],
  "t": [
   "Long banquet table setting",
   "Votive and pillar candles",
   "Hanging greenery and chandeliers"
  ],
  "p": [
   95,
   60,
   1800
  ],
  "w": [
   "Prairie Rentals",
   "Glow Rentals",
   "Fern Hall Florals"
  ],
  "img": "images/photo-04.jpg"
 },
 {
  "n": "Garden welcome banner",
  "k": "Signage",
  "c": [
   "#f4f0e8",
   "#7a5a38",
   "#6f8f55"
  ],
  "t": [
   "Fabric welcome banner on wood frame",
   "Wicker flower basket",
   "Lanterns and pillar candles"
  ],
  "p": [
   85,
   45,
   30
  ],
  "w": [
   "Ink & Oak",
   "Wild Stem Studio",
   "Home & Hearth"
  ],
  "img": "images/photo-05.jpg"
 },
 {
  "n": "Floral dessert buffet",
  "k": "Dessert",
  "c": [
   "#d9a0a8",
   "#f4efe6",
   "#c9a45a"
  ],
  "t": [
   "White display risers",
   "Dessert cups and cake stands",
   "Pink rose centerpiece urns"
  ],
  "p": [
   40,
   110,
   180
  ],
  "w": [
   "Prairie Rentals",
   "Sugar Lane Bakery",
   "Petal Post"
  ],
  "img": "images/photo-06.jpg"
 },
 {
  "n": "Italian long-table dinner",
  "k": "Dinner",
  "c": [
   "#b3342a",
   "#e9c24a",
   "#6f7f4a"
  ],
  "t": [
   "Red gingham table runner",
   "Taper candlesticks",
   "Lemons and olive branch centerpieces"
  ],
  "p": [
   22,
   18,
   35
  ],
  "w": [
   "Home & Hearth",
   "Wick & Wander",
   "Wild Stem Studio"
  ],
  "img": "images/photo-07.jpg"
 },
 {
  "n": "Gold and blush 50th balloons",
  "k": "Birthday",
  "c": [
   "#d6b99a",
   "#c9a45a",
   "#f1e3cc"
  ],
  "t": [
   "Balloon garland arch",
   "Lighted marquee numbers",
   "Custom arch backdrop"
  ],
  "p": [
   220,
   75,
   150
  ],
  "w": [
   "Balloon Bar KC",
   "Glow Rentals",
   "Ink & Oak"
  ],
  "img": "images/photo-08.jpg"
 },
 {
  "n": "Sage and gold birthday backdrop",
  "k": "Birthday",
  "c": [
   "#a9b592",
   "#e9c98a",
   "#f4efe6"
  ],
  "t": [
   "Sage and chrome balloon arch",
   "White cylinder cake stands",
   "Neon-script arch sign"
  ],
  "p": [
   240,
   60,
   130
  ],
  "w": [
   "Balloon Bar KC",
   "Prairie Rentals",
   "Ink & Oak"
  ],
  "img": "images/photo-09.jpg"
 },
 {
  "n": "Kraft paper going-away party",
  "k": "Party",
  "c": [
   "#a77c52",
   "#b3342a",
   "#e9dfd0"
  ],
  "t": [
   "Hand-painted kraft banner",
   "Grazing table with pizza and bread",
   "Pillar candles with baby’s breath"
  ],
  "p": [
   30,
   120,
   24
  ],
  "w": [
   "Ink & Oak",
   "Table & Fork",
   "Wild Stem Studio"
  ],
  "img": "images/photo-10.jpg"
 },
 {
  "n": "Graduation photo display",
  "k": "Graduation",
  "c": [
   "#8a6a48",
   "#e9dfd0",
   "#e08a3a"
  ],
  "t": [
   "Rustic frames with clothespin photo wall",
   "Framed photos and certificates",
   "Ivory table runner and tassel display"
  ],
  "p": [
   90,
   35,
   28
  ],
  "w": [
   "Oak & Anvil",
   "Home & Hearth",
   "Linen Loft"
  ],
  "img": "images/photo-11.jpg"
 },
 {
  "n": "Black and gold grad dessert bar",
  "k": "Graduation",
  "c": [
   "#1f1f1f",
   "#c9a45a",
   "#f4efe6"
  ],
  "t": [
   "Foil balloon letters",
   "Crystal chandelier and fairy lights",
   "White dessert risers with floral"
  ],
  "p": [
   45,
   160,
   40
  ],
  "w": [
   "Balloon Bar KC",
   "Glow Rentals",
   "Prairie Rentals"
  ],
  "img": "images/photo-12.jpg"
 }
];
function art(p){return '<img src="'+p.img+'" alt="'+p.n+'" loading="lazy">'}
var gal=$('gal'),saved={Ceremony:[0,4],Reception:[3,5,6],Celebrations:[7,8,11]},sel=null;
var flt='All',ks=['All'];P.forEach(function(p){if(ks.indexOf(p.k)<0)ks.push(p.k)});
function drawGal(){$('fl').innerHTML=ks.map(function(k){return '<button data-f="'+k+'" aria-pressed="'+(k===flt)+'">'+k+'</button>'}).join('');gal.innerHTML=P.map(function(p,i){return flt==='All'||p.k===flt?'<div class="ph" tabindex="0" data-i="'+i+'">'+art(p)+'<span>'+p.n+'</span></div>':''}).join('')}
$('fl').addEventListener('click',function(e){if(e.target.dataset.f){flt=e.target.dataset.f;drawGal()}});drawGal();
function pick(i){
  sel=i;gal.querySelectorAll('.ph').forEach(function(e){e.classList.toggle('on',+e.dataset.i===i)});var p=P[i];
  $('panel').classList.add('open');$('panel').innerHTML='<button class="x" id="px" aria-label="Close">×</button><img src="'+p.img+'" alt="'+p.n+'" style="margin-bottom:14px"><h3 class="serif">'+p.n+'</h3>'+p.t.map(function(t,k){return '<div class="item"><span>'+t+'<small>Nearby: '+p.w[k]+'</small></span><span class="price">$'+p.p[k]+'</span></div>'}).join('')+'<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">'+Object.keys(saved).map(function(k,j){return '<button class="btn'+(j?' ghost':'')+'" data-b="'+k+'">Save to '+k+'</button>'}).join('')+'</div>';
}
gal.addEventListener('dblclick',function(e){var p=e.target.closest('.ph');if(p)pick(+p.dataset.i)});
gal.addEventListener('keydown',function(e){var p=e.target.closest('.ph');if(p&&e.key==='Enter')pick(+p.dataset.i)});
$('panel').addEventListener('click',function(e){var b=e.target.dataset.b;if(!b)return;if(saved[b].indexOf(sel)<0)saved[b].push(sel);e.target.textContent='Saved to '+b;drawBoards()});
function drawBoards(){
  $('boards').innerHTML=Object.keys(saved).map(function(k){
    var ids=saved[k],sw=[];ids.forEach(function(i){P[i].c.forEach(function(c){if(sw.indexOf(c)<0)sw.push(c)})});
    return '<div class="card"><h3 class="serif">'+k+'</h3><div class="mini">'+ids.map(function(i){return '<div class="ph">'+art(P[i])+'</div>'}).join('')+'<div class="slot">Save more from Inspiration</div></div><div class="sw" title="Palette">'+sw.slice(0,8).map(function(c){return '<i style="background:'+c+'"></i>'}).join('')+'</div></div>';
  }).join('');
}
drawBoards();

var V={Florals:[["Maple & Vine","$1,400","4.8 (212)","Garden, loose","6 mi","Yes","“Matched our photo exactly.”"],["Fern Hall","$1,900","4.9 (96)","Modern, sculptural","11 mi","Yes","“Worth every dollar.”"],["Petal Post","$1,650","4.6 (141)","Classic, romantic","9 mi","Waitlist","“Lovely, a little slow to reply.”"]],
Venues:[["The Foundry","$6,200","4.7 (180)","Industrial, modern","3 mi","Yes","“Easy to decorate.”"],["Willow Barn","$7,800","4.9 (121)","Rustic, outdoor","24 mi","Yes","“Stunning at sunset.”"],["Hall on Grand","$5,400","4.5 (260)","Classic ballroom","5 mi","Waitlist","“Great staff, tight parking.”"]],
Catering:[["Table & Fork","$78/guest","4.8 (150)","Seasonal, plated","8 mi","Yes","“Guests asked for the recipe.”"],["Smoke & Rye","$62/guest","4.7 (203)","BBQ, family style","10 mi","Yes","“Zero leftovers.”"],["Olive Branch","$84/guest","4.9 (77)","Mediterranean","7 mi","Yes","“Beautiful presentation.”"]]};
var L=["Starting price","Rating","Style","Distance","Open on Oct 12","Review"],cat="Florals";
function drawCmp(){
  $('seg').innerHTML=Object.keys(V).map(function(k){return '<button data-c="'+k+'" aria-pressed="'+(k===cat)+'">'+k+'</button>'}).join('');
  var r=V[cat];
  $('cmp').innerHTML='<table><tr><th></th>'+r.map(function(v){return '<th class="v">'+v[0]+'</th>'}).join('')+'</tr>'+L.map(function(l,i){return '<tr><td>'+l+'</td>'+r.map(function(v){return i===5?'<td><q>'+v[6]+'</q></td>':'<td>'+v[i+1-(i>0?0:0)]+'</td>'}).join('')+'</tr>'}).join('')+'<tr><td></td>'+r.map(function(){return '<td><button class="btn ghost">Request quote</button></td>'}).join('')+'</tr></table>';
}
$('seg').addEventListener('click',function(e){if(e.target.dataset.c){cat=e.target.dataset.c;drawCmp()}});drawCmp();

var cats=[["Venue",.34,8000],["Catering",.28,7200],["Florals & decor",.12,3200],["Photography",.1,2600],["Music",.06,1200],["Attire & rings",.1,2500]];
function money(n){return '$'+Math.round(n).toLocaleString('en-US')}
function drawBudget(){
  var t=+$('rng').value,s=0;$('tot').textContent=money(t);
  $('bars').innerHTML=cats.map(function(c){var cap=t*c[1];s+=c[2];return '<div class="bar"><div class="t"><span>'+c[0]+'</span><span>'+money(c[2])+' of '+money(cap)+'</span></div><div class="track"><div class="fill'+(c[2]>cap?' over':'')+'" style="width:'+Math.min(100,c[2]/cap*100)+'%"></div></div></div>'}).join('');
  $('spent').textContent=money(s);$('left').textContent=money(t-s);
}
$('rng').addEventListener('input',drawBudget);drawBudget();

var G=[["Maya & Jordan Ellis","yes"],["Aunt Carol","yes"],["Devon Park","maybe"],["The Nguyen family","yes"],["Sam Rivera","no"],["Priya Shah","maybe"]],LB={yes:"Attending",maybe:"Awaiting reply",no:"Declined"},OR=["maybe","yes","no"];
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function drawG(){
  $('list').innerHTML=G.map(function(g,i){return '<div class="rsvp"><span>'+esc(g[0])+'</span><button class="chip" data-i="'+i+'" data-s="'+g[1]+'">'+LB[g[1]]+'</button></div>'}).join('');
  var n=function(s){return G.filter(function(g){return g[1]===s}).length};
  $('gs').innerHTML='<div><b>'+n('yes')+'</b><span>attending</span></div><div><b>'+n('maybe')+'</b><span>awaiting</span></div><div><b>'+n('no')+'</b><span>declined</span></div>';
}
$('list').addEventListener('click',function(e){var i=e.target.dataset.i;if(i!=null){G[i][1]=OR[(OR.indexOf(G[i][1])+1)%3];drawG()}});
$('ga').addEventListener('click',function(){var v=$('gn').value.trim();if(v){G.push([v,"maybe"]);$('gn').value='';drawG()}});
drawG();
function closeP(){$('panel').classList.remove('open')}document.addEventListener('keydown',function(e){if(e.key==='Escape')closeP()});document.addEventListener('mousedown',function(e){var pn=$('panel');if(pn.classList.contains('open')&&!pn.contains(e.target))closeP()});$('panel').addEventListener('click',function(e){if(e.target.id==='px')closeP()});
$('collage').innerHTML=[0,2,3].map(function(i){return '<div class="ph">'+art(P[i])+'</div>'}).join('');
$('jb').addEventListener('click',function(){var v=$('em').value.trim();$('jm').textContent=/^\S+@\S+\.\S+$/.test(v)?'You’re on the list. We’ll be in touch.':'Enter a valid email address to join.'});
route();
