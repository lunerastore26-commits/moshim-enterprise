const products = [
 {id:1,name:"The Sculpt Bra",category:"Bras",price:1499,oldPrice:1899,tag:"BESTSELLER",color:"Midnight wine",sizes:["32B","34B","36B","34C","36C"],image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",description:"A considered everyday silhouette with a smooth finish and a supportive feel."},
 {id:2,name:"Soft Form Bralette",category:"Bras",price:1199,tag:"EVERYDAY",color:"Soft rose",sizes:["XS","S","M","L","XL"],image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",description:"A relaxed essential made for easy layering and all-day comfort."},
 {id:3,name:"Second Skin Brief",category:"Panties",price:599,tag:"NEW",color:"Nude",sizes:["XS","S","M","L","XL"],image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A clean, lightweight brief designed to become part of your everyday rotation."},
 {id:4,name:"The Signature Set",category:"Lingerie Sets",price:2199,oldPrice:2599,tag:"SIGNATURE",color:"Burgundy",sizes:["32B / S","34B / M","36B / L"],image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",description:"A coordinated set that brings together considered details and a confident fit."},
 {id:5,name:"Everyday Comfort Bra",category:"Bras",price:999,tag:"ESSENTIAL",color:"Warm beige",sizes:["32B","34B","36B","34C","36C"],image:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",description:"A dependable wardrobe staple with a soft hand-feel and timeless shape."},
 {id:6,name:"Contour Lace Brief",category:"Panties",price:699,tag:"DETAIL EDIT",color:"Black",sizes:["XS","S","M","L","XL"],image:"https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=85",description:"An elevated brief with delicate visual texture and a comfortable fit."},
 {id:7,name:"After Hours Set",category:"Lingerie Sets",price:2499,tag:"LIMITED EDIT",color:"Deep plum",sizes:["32B / S","34B / M","36B / L"],image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",description:"A statement pairing for the moments you want to make your own."},
 {id:8,name:"Barely There Brief",category:"Panties",price:549,tag:"SOFT TOUCH",color:"Ivory",sizes:["XS","S","M","L","XL"],image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",description:"A soft, uncomplicated piece with a barely-there feel."}
];
let activeFilter="All",activeProduct=null,bag=JSON.parse(localStorage.getItem("moshimBag")||"[]");
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],money=n=>"₹"+n.toLocaleString("en-IN");
function renderProducts(){const list=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&((!$("#search-input").value)||p.name.toLowerCase().includes($("#search-input").value.toLowerCase())||p.category.toLowerCase().includes($("#search-input").value.toLowerCase())));$("#product-grid").innerHTML=list.map(p=>'<article class="product-card"><div class="product-image" data-open="'+p.id+'"><img loading="lazy" src="'+p.image+'" alt="'+p.name+'"><span class="product-tag">'+p.tag+'</span><button class="quick-view" data-open="'+p.id+'">QUICK VIEW +</button></div><div class="product-meta"><h3>'+p.name+'</h3><p>'+p.category+' · '+p.color+'</p><div class="product-price">'+(p.oldPrice?'<del>'+money(p.oldPrice)+'</del>':'')+money(p.price)+'</div></div></article>').join("")||'<p>No pieces found. Try another search.</p>'}
function openQuick(id){activeProduct=products.find(p=>p.id===id);if(!activeProduct)return;$("#quick-image").src=activeProduct.image;$("#quick-image").alt=activeProduct.name;$("#quick-name").textContent=activeProduct.name;$("#quick-price").textContent=money(activeProduct.price);$("#quick-description").textContent=activeProduct.description;$("#quick-size").innerHTML='<option value="">Choose your size</option>'+activeProduct.sizes.map(s=>'<option>'+s+'</option>').join("");$("#quick-modal").classList.add("open");$("#quick-modal").setAttribute("aria-hidden","false")}
function saveBag(){localStorage.setItem("moshimBag",JSON.stringify(bag));renderBag()}
function addToBag(product,size){const found=bag.find(x=>x.id===product.id&&x.size===size);if(found)found.qty++;else bag.push({id:product.id,size,qty:1});saveBag();closeQuick();toast(product.name+" added to your bag")}
function renderBag(){const count=bag.reduce((n,x)=>n+x.qty,0),total=bag.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);$("#bag-count").textContent=count;$("#drawer-count").textContent="("+count+")";$("#bag-subtotal").textContent=money(total);$("#bag-items").innerHTML=bag.length?bag.map(x=>{const p=products.find(y=>y.id===x.id);return '<div class="bag-line"><img src="'+p.image+'" alt=""><div><h4>'+p.name+'</h4><p>Size: '+x.size+' · Qty: '+x.qty+'</p><button data-remove="'+p.id+'" data-size="'+x.size+'">REMOVE</button></div><strong>'+money(p.price*x.qty)+'</strong></div>'}).join(""):'<p class="empty-bag">Your bag is waiting for something lovely.</p>'}
function openBag(){$("#bag-drawer").classList.add("open");$("#drawer-backdrop").classList.add("open");$("#bag-drawer").setAttribute("aria-hidden","false")}
function closeBag(){$("#bag-drawer").classList.remove("open");$("#drawer-backdrop").classList.remove("open");$("#bag-drawer").setAttribute("aria-hidden","true")}
function closeQuick(){$("#quick-modal").classList.remove("open");$("#quick-modal").setAttribute("aria-hidden","true")}
let toastTimer;function toast(msg){$("#toast").textContent=msg;$("#toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").classList.remove("show"),2400)}
$("#product-grid").addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)openQuick(Number(b.dataset.open))});
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;$$(".filter-chip").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$$("[data-filter-link]").forEach(a=>a.addEventListener("click",()=>{activeFilter=a.dataset.filterLink;$$(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts()}));
$("#clear-filter").addEventListener("click",()=>{activeFilter="All";$$(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));renderProducts()});
$("#quick-add").addEventListener("click",()=>{const size=$("#quick-size").value;if(!size){toast("Please choose a size first");return}addToBag(activeProduct,size)});
$(".bag-toggle").addEventListener("click",openBag);$(".close-drawer").addEventListener("click",closeBag);$("#drawer-backdrop").addEventListener("click",closeBag);$(".quick-close").addEventListener("click",closeQuick);$("#quick-modal").addEventListener("click",e=>{if(e.target.id==="quick-modal")closeQuick()});
$("#bag-items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;bag=bag.filter(x=>!(x.id===Number(b.dataset.remove)&&x.size===b.dataset.size));saveBag()});
$("#checkout-btn").addEventListener("click",()=>toast("Checkout will be activated after payment and order setup."));
$(".search-toggle").addEventListener("click",()=>{$("#search-panel").classList.toggle("open");$("#search-input").focus()});$("#search-close").addEventListener("click",()=>{$("#search-panel").classList.remove("open");$("#search-input").value="";renderProducts()});$("#search-input").addEventListener("input",renderProducts);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeBag();closeQuick();$("#search-panel").classList.remove("open")}});
renderProducts();renderBag();
/* MOSHIM motion direction: hero entrance, scroll reveals and product choreography. */
(function initMoshimMotion(){
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!window.gsap||reduced)return;
  if(window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
  gsap.fromTo(".site-header",{y:-22,opacity:0},{y:0,opacity:1,duration:.85,ease:"power3.out",delay:.12});
  gsap.fromTo(".hero-content > *",{y:32,opacity:0},{y:0,opacity:1,duration:1,stagger:.12,ease:"power3.out",delay:.2});
  gsap.fromTo(".hero-index,.hero-side-note,.hero-bottom",{opacity:0},{opacity:1,duration:1,stagger:.12,delay:.75});
  if(window.ScrollTrigger){
    gsap.utils.toArray(".intro > *, .section-heading, .collection-card, .campaign-content > *, .value, .footer-top > *").forEach(el=>{
      gsap.fromTo(el,{y:30,opacity:0},{y:0,opacity:1,duration:.8,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
    });
    gsap.to(".campaign-photo",{yPercent:-8,ease:"none",scrollTrigger:{trigger:".campaign",start:"top bottom",end:"bottom top",scrub:1}});
  }
  const grid=document.querySelector("#product-grid");
  if(grid&&window.MutationObserver){
    const revealProducts=()=>{
      const cards=grid.querySelectorAll(".product-card");
      if(!cards.length)return;
      gsap.fromTo(cards,{y:22,opacity:0},{y:0,opacity:1,duration:.55,stagger:.065,ease:"power2.out"});
    };
    new MutationObserver(revealProducts).observe(grid,{childList:true});
  }
  document.querySelectorAll(".desktop-nav a").forEach(link=>{
    link.addEventListener("click",()=>{
      const nav=document.querySelector(".desktop-nav");
      if(window.innerWidth<=640){nav.style.display="none";nav.style.position="";nav.style.top="";nav.style.left="";nav.style.right="";nav.style.padding="";}
    });
  });
})();

/* Editorial motion system */
(function(){
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const nav=document.querySelector(".desktop-nav");
 if(window.innerWidth<=640)nav.style.display="none";
 document.querySelector(".menu-toggle").addEventListener("click",()=>{
  const open=nav.dataset.open==="yes";nav.dataset.open=open?"no":"yes";
  nav.style.display=open?"none":"flex";nav.style.position=open?"":"absolute";nav.style.top=open?"":"70px";nav.style.left="0";nav.style.right="0";nav.style.padding="25px 7vw";nav.style.background="#FAFBFB";nav.style.flexDirection="column";nav.style.zIndex="35";
 });
 nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{if(innerWidth<=640){nav.style.display="none";nav.dataset.open="no";}}));
 if(reduce||!window.gsap)return;
 gsap.registerPlugin(ScrollTrigger);
 gsap.from(".hero-copy > *",{y:35,opacity:0,duration:1,stagger:.13,ease:"power3.out",delay:.12});
 gsap.from(".hero-visual",{x:35,opacity:0,duration:1.2,ease:"power3.out",delay:.2});
 gsap.utils.toArray(".intro > *, .section-heading, .collection-card, .campaign-content > *, .value, .newsletter > *, .footer-top > *").forEach(el=>gsap.from(el,{y:32,opacity:0,duration:.8,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}}));
 gsap.to(".campaign-image img",{yPercent:-7,ease:"none",scrollTrigger:{trigger:".campaign",start:"top bottom",end:"bottom top",scrub:1}});
 const grid=document.querySelector("#product-grid");
 if(grid&&window.MutationObserver)new MutationObserver(()=>gsap.fromTo(grid.querySelectorAll(".product-card"),{y:24,opacity:0},{y:0,opacity:1,duration:.55,stagger:.07,ease:"power2.out"})).observe(grid,{childList:true});
})();