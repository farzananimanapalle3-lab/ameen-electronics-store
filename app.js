const categories=[["Arduino & Boards","▦"],["Sensors","⌁"],["Components","⊞"],["Robotics","⚙"],["Tools & Workshop","♨"],["Mobile & Accessories","▯"],["Audio","♫"],["Gaming","⌨"],["Smart Home","⌂"],["CCTV & Security","◉"],["Computers","▣"],["Mobiles","▯"],["Power & Solar","☀"]];
const grid=document.getElementById("productGrid"), search=document.getElementById("searchInput"), filter=document.getElementById("categoryFilter"), sort=document.getElementById("sortFilter");
function renderCategories(){document.getElementById("categoryGrid").innerHTML=categories.map(([name,icon])=>`<button class="category" data-category="${name}"><span class="ico">${icon}</span><b>${name}</b><small>Explore items ↗</small></button>`).join("");categories.forEach(([name])=>{const o=document.createElement("option");o.value=name;o.textContent=name;filter.append(o)});document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{filter.value=b.dataset.category;renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"})}))}
const categoryImages = {
"Arduino & Boards":"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
"Sensors":"https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=700&q=80",
"Components":"https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=700&q=80",
"Robotics":"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=700&q=80",
"Tools & Workshop":"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=80",
"Mobile & Accessories":"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
"Audio":"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
"Gaming":"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=700&q=80",
"Smart Home":"https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80",
"CCTV & Security":"https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=700&q=80",
"Computers":"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80",
"Mobiles":"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
"Power & Solar":"https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=700&q=80"
};
function renderProducts(){let items=PRODUCTS.filter(p=>(filter.value==="All"||p.c===filter.value)&&(`${p.n} ${p.c} ${p.d}`.toLowerCase().includes(search.value.toLowerCase())));if(sort.value==="az")items.sort((a,b)=>a.n.localeCompare(b.n));grid.innerHTML=items.map(p=>`<article class="product"><a class="product-image" href="${p.s}" target="_blank" rel="noopener noreferrer" aria-label="View ${p.n} on Amazon"><img src="${categoryImages[p.c]}" alt="${p.n} product photo" loading="lazy"><span>${p.i}</span><small>VIEW PRODUCT ↗</small></a><span class="cat">${p.c}</span><h3>${p.n}</h3><p>${p.d}</p><a href="${p.s}" target="_blank" rel="noopener noreferrer">Check on Amazon <span>↗</span></a><a href="${p.f}" target="_blank" rel="noopener noreferrer" style="margin-top:9px;color:#a9c5d2">Check on Flipkart <span>↗</span></a></article>`).join("");document.getElementById("emptyState").hidden=items.length!==0}
search.addEventListener("input",renderProducts);filter.addEventListener("change",renderProducts);sort.addEventListener("change",renderProducts);renderCategories();renderProducts();document.getElementById("year").textContent=new Date().getFullYear();
const smart=document.getElementById("smartlinkButton"),url=window.STORE_CONFIG?.smartlinkUrl?.trim();if(url){smart.href=url}else{smart.href="#";smart.addEventListener("click",e=>{e.preventDefault();alert("The Smartlink will be activated after you provide your Adsterra URL.")})}