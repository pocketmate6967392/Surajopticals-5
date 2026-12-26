const WHATSAPP_NUMBER = "919517340961";
// Set a numeric price (in INR) below when confirmed. Leave null to show "Ask for Price".
const products = [
 {id:"p1",name:"Classic Aviator",description:"Timeless metal aviators with a confident, clean silhouette.",image:"images/sunglasses-01.svg",price:null},
 {id:"p2",name:"Urban Black",description:"A bold everyday frame with understated matte-black finish.",image:"images/sunglasses-02.svg",price:null},
 {id:"p3",name:"Heritage Club",description:"A refined browline profile inspired by vintage eyewear.",image:"images/sunglasses-03.svg",price:null},
 {id:"p4",name:"Coastal Round",description:"A relaxed rounded frame made for effortless weekends.",image:"images/sunglasses-04.svg",price:null},
 {id:"p5",name:"Velocity Sport",description:"A lightweight sport-inspired look with a wraparound feel.",image:"images/sunglasses-05.svg",price:null},
 {id:"p6",name:"Élite Square",description:"A modern statement frame with a premium polished edge.",image:"images/sunglasses-06.svg",price:null}
];
const $ = s => document.querySelector(s);
const grid=$("#productGrid"), overlay=$("#overlay"), drawer=$("#cartDrawer"), checkout=$("#checkoutModal"), viewer=$("#viewerModal");
let cart = JSON.parse(localStorage.getItem("surajOpticalsCart") || "[]");
let activeProduct=null, rotation=0, zoom=1, autoTimer=null, dragging=false, startX=0, startRotation=0;
const money = n => "₹"+Number(n).toLocaleString("en-IN");
const productById = id => products.find(p=>p.id===id);
function renderProducts(){
 grid.innerHTML=products.map((p,i)=>`<article class="product-card"><div class="product-image"><span class="product-number">0${i+1} / 06</span><img src="${p.image}" alt="${p.name} sunglasses" loading="lazy"></div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-meta"><span>${p.price==null?"ASK FOR PRICE":money(p.price)}</span><span>PREMIUM EDIT</span></div><div class="product-actions"><button class="small-btn primary" data-add="${p.id}">Add to bag +</button><button class="small-btn" data-buy="${p.id}">Buy now ↗</button><button class="small-btn" data-view="${p.id}" style="grid-column:1/-1">View interactive demo ↗</button></div></div></article>`).join("");
}
function save(){localStorage.setItem("surajOpticalsCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();toast(productById(id).name+" added to your bag.");}
function renderCart(){
 const count=cart.reduce((n,x)=>n+x.qty,0);$("#cartCount").textContent=count;$("#drawerCount").textContent=`(${count})`;
 if(!cart.length){$("#cartItems").innerHTML='<div class="empty-cart">Your bag is waiting for something special.</div>';return;}
 $("#cartItems").innerHTML=cart.map(item=>{const p=productById(item.id);if(!p)return "";return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${p.price==null?"Price confirmed on WhatsApp":money(p.price)}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div><button class="remove-btn" data-remove="${p.id}">Remove</button></div><small>× ${item.qty}</small></div>`}).join("");
}
function showOverlay(){overlay.classList.add("show");}
function hidePanels(){drawer.classList.remove("open");checkout.classList.remove("open");viewer.classList.remove("open");overlay.classList.remove("show");drawer.setAttribute("aria-hidden","true");checkout.setAttribute("aria-hidden","true");viewer.setAttribute("aria-hidden","true");stopAuto();}
function openCart(){showOverlay();drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");}
function openCheckout(){if(!cart.length){toast("Your bag is empty. Add a frame first.");return;}drawer.classList.remove("open");renderCheckoutSummary();showOverlay();checkout.classList.add("open");checkout.setAttribute("aria-hidden","false");$("#formMessage").textContent="";}
function renderCheckoutSummary(){
 $("#checkoutSummary").innerHTML=cart.map(item=>{const p=productById(item.id);return `<div><span>${p.name} × ${item.qty}</span><b>${p.price==null?"Ask for price":money(p.price*item.qty)}</b></div>`}).join("")+`<div style="border-top:1px solid #ffffff22;padding-top:9px;margin-top:8px"><b>Order total</b><b>${cart.some(x=>productById(x.id).price==null)?"To be confirmed":money(cart.reduce((n,x)=>n+productById(x.id).price*x.qty,0))}</b></div>`;
}
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2400);}
grid.addEventListener("click",e=>{const add=e.target.closest("[data-add]"),buy=e.target.closest("[data-buy]"),view=e.target.closest("[data-view]");if(add)addToCart(add.dataset.add);if(buy){addToCart(buy.dataset.buy);openCheckout();}if(view)openViewer(view.dataset.view);});
$("#cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const item=cart.find(x=>x.id===q.dataset.qty);if(item){item.qty+=Number(q.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==q.dataset.qty);save();}}if(r){cart=cart.filter(x=>x.id!==r.dataset.remove);save();}});
$("#cartOpen").onclick=openCart;$("#cartClose").onclick=hidePanels;$("#checkoutClose").onclick=hidePanels;$("#viewerClose").onclick=hidePanels;overlay.onclick=hidePanels;$("#checkoutFromCart").onclick=openCheckout;
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();const name=$("#customerName").value.trim(),phone=$("#customerPhone").value.replace(/\D/g,""),address=$("#customerAddress").value.trim(),msg=$("#formMessage");
 if(!cart.length){msg.textContent="Your bag is empty.";return;}
 if(name.length<2){msg.textContent="Please enter your full name.";$("#customerName").focus();return;}
 if(!/^[6-9]\d{9}$/.test(phone)){msg.textContent="Enter a valid 10-digit Indian mobile number.";$("#customerPhone").focus();return;}
 if(address.length<10){msg.textContent="Please enter your complete delivery address.";$("#customerAddress").focus();return;}
 const lines=cart.map((item,i)=>{const p=productById(item.id);return `${i+1}. ${p.name}\n   Quantity: ${item.qty}\n   Price: ${p.price==null?"To be confirmed":money(p.price*item.qty)}\n   Product image: ${new URL(p.image,location.href).href}`;});
 const known=cart.every(x=>productById(x.id).price!==null);
 const total=known?`\nTotal: ${money(cart.reduce((n,x)=>n+productById(x.id).price*x.qty,0))}`:"\nTotal: To be confirmed by Suraj Opticals";
 const message=`NEW ORDER — SURAJ OPTICALS\n\nORDER DETAILS:\n\n${lines.join("\n\n")}${total}\n\nCUSTOMER DETAILS:\n\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n\nPlease confirm this order.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
function openViewer(id){activeProduct=productById(id);if(!activeProduct)return;$("#viewerTitle").textContent=activeProduct.name;$("#viewerImage").src=activeProduct.image;rotation=0;zoom=1;applyView();showOverlay();viewer.classList.add("open");viewer.setAttribute("aria-hidden","false");}
function applyView(){const img=$("#viewerImage");img.style.transform=`rotateY(${rotation}deg) scale(${zoom}) rotateZ(-5deg)`;}
const stage=$("#viewerStage");
stage.addEventListener("pointerdown",e=>{dragging=true;startX=e.clientX;startRotation=rotation;stage.setPointerCapture(e.pointerId);});
stage.addEventListener("pointermove",e=>{if(!dragging)return;rotation=startRotation+(e.clientX-startX)*.8;applyView();});
stage.addEventListener("pointerup",()=>dragging=false);stage.addEventListener("pointercancel",()=>dragging=false);
function stopAuto(){if(autoTimer){clearInterval(autoTimer);autoTimer=null;}$("#autoRotate").textContent="Ⅱ Auto-rotate: Off";}
$("#autoRotate").onclick=()=>{if(autoTimer){stopAuto();return;}$("#autoRotate").textContent="Ⅱ Auto-rotate: On";autoTimer=setInterval(()=>{rotation=(rotation+1.2)%360;applyView();},35);};
$("#resetView").onclick=()=>{rotation=0;zoom=1;applyView();};
$("#zoomIn").onclick=()=>{zoom=Math.min(1.65,zoom+.1);applyView();};$("#zoomOut").onclick=()=>{zoom=Math.max(.65,zoom-.1);applyView();};
$("#menuToggle").onclick=()=>{const nav=$("#mainNav"),open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));};
$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A"){$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}});
$("#year").textContent=new Date().getFullYear();renderProducts();renderCart();
