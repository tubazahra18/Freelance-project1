const dishes = {
  lamb:{name:"Herb-crusted lamb",price:2450}, salad:{name:"Garden harvest salad",price:1350},
  pizza:{name:"Garden stone-baked pizza",price:1850}, burger:{name:"Classic house burger",price:1750},
  pasta:{name:"Slow Sunday pasta",price:1650}, dessert:{name:"Chocolate cloud",price:950}
};
const cart = {};
const money = n => "Rs. " + n.toLocaleString("en-PK");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2300)}
function renderCart(){
  const entries=Object.entries(cart).filter(([,q])=>q>0);
  const count=entries.reduce((sum,[,q])=>sum+q,0);
  const total=entries.reduce((sum,[id,q])=>sum+dishes[id].price*q,0);
  cartCount.textContent=count;cartTotal.textContent=money(total);
  document.getElementById("checkoutBtn").disabled=!count;
  if(!entries.length){cartItems.innerHTML='<p class="empty-cart">Your basket is waiting for something delicious.</p>';return}
  cartItems.innerHTML=entries.map(([id,q])=>`<div class="cart-item"><div><strong>${dishes[id].name}</strong><small>${money(dishes[id].price)} each</small></div><div class="quantity"><button data-change="${id}" data-step="-1" aria-label="Remove one">−</button><span>${q}</span><button data-change="${id}" data-step="1" aria-label="Add one">+</button></div></div>`).join("");
}
function openCart(){drawer.classList.add("open");overlay.classList.add("open");drawer.setAttribute("aria-hidden","false")}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open");drawer.setAttribute("aria-hidden","true")}
document.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>{const id=btn.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();notify(dishes[id].name+" added to your basket")}));
cartItems.addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(!b)return;const id=b.dataset.change;cart[id]=Math.max(0,(cart[id]||0)+Number(b.dataset.step));renderCart()});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{closeCart();document.getElementById("reservation").scrollIntoView({behavior:"smooth"});document.querySelector("#bookingForm [name=notes]").value="I'd like to enquire about: "+Object.entries(cart).filter(([,q])=>q).map(([id,q])=>`${q} × ${dishes[id].name}`).join(", ");notify("Your basket has been added to the reservation note")});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".dish-card").forEach(card=>card.classList.toggle("hidden",b.dataset.filter!=="all"&&card.dataset.category!==b.dataset.filter))});
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",open);menuToggle.textContent=open?"×":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰"}));
const dateInput=document.getElementById("bookingDate");
const today=new Date();dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
document.getElementById("bookingForm").addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;const data=new FormData(form);const msg=document.getElementById("formMessage");if(new Date(data.get("date")+"T00:00:00")<new Date(new Date().toDateString())){msg.textContent="Please choose today or a future date.";msg.className="form-message error";return}msg.className="form-message";msg.textContent=`Thanks, ${data.get("name")}! Your reservation request for ${data.get("guests")} guest(s) on ${data.get("date")} at ${data.get("time")} is ready. This demo does not send it to the restaurant.`;form.reset();dateInput.min=new Date().toISOString().slice(0,10)});
document.getElementById("year").textContent=new Date().getFullYear();
renderCart();
