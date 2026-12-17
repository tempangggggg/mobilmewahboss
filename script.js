// Supabase project configuration (publishable/anon key is intended for browser use).
const SUPABASE_URL = "https://ryecmhooslhowtkxbzmt.supabase.co";
const SUPABASE_KEY = "sb_publishable_f-fkye415kKxRpifhrUraQ_N4r1WSqT";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Nomor WhatsApp resmi LUXETIME digunakan konsisten untuk semua tombol kontak.
const WHATSAPP_NUMBER = "6283197668576";

const cars = [
  {name:"Porsche 911 Carrera",price:"Rp 4.850.000.000",type:"SPORTS CAR",image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",description:"Ikon sports car dengan karakter performa, desain abadi, dan pengalaman berkendara yang presisi."},
  {name:"Mercedes-Benz G63",price:"Rp 7.250.000.000",type:"LUXURY SUV",image:"https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=1000&q=85",description:"SUV berkarakter kuat yang memadukan kemewahan, kenyamanan, dan kemampuan di berbagai medan."},
  {name:"Lamborghini Huracán",price:"Rp 11.200.000.000",type:"SUPERCAR",image:"https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=85",description:"Supercar dengan desain dramatis dan karakter performa yang dirancang untuk mencuri perhatian."},
  {name:"BMW i7",price:"Rp 3.350.000.000",type:"ELECTRIC LUXURY",image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85",description:"Kemewahan modern dengan teknologi elektrifikasi dan kenyamanan kabin kelas atas."},
  {name:"Range Rover Sport",price:"Rp 4.650.000.000",type:"LUXURY SUV",image:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85",description:"Perpaduan desain elegan, kenyamanan premium, dan kemampuan SUV serbaguna."},
  {name:"Ferrari Roma",price:"Rp 8.900.000.000",type:"GRAND TOURER",image:"https://images.unsplash.com/photo-1592198084033-a53d7f5f3e2e?auto=format&fit=crop&w=1000&q=85",description:"Grand tourer dengan garis desain elegan dan jiwa performa khas Ferrari."}
];

const carGrid=document.getElementById("carGrid");
const carCount=document.getElementById("carCount");
function displayCars(list){
  carCount.textContent=list.length+" VEHICLES";
  if(!list.length){carGrid.innerHTML='<p class="empty-state">Mobil tidak ditemukan. Coba kata kunci lain.</p>';return;}
  carGrid.innerHTML=list.map((car)=>`
    <article class="car-card">
      <img src="${car.image}" alt="${car.name}" loading="lazy">
      <div class="car-info"><span class="car-type">${car.type}</span><h3>${car.name}</h3><p class="price">${car.price}</p>
      <div class="car-actions"><button type="button" data-car="${car.name}">VIEW DETAILS ↗</button><button type="button" class="add-cart" data-add-cart="${car.name}">+ KERANJANG</button></div></div>
    </article>`).join("");
}
displayCars(cars);

document.getElementById("searchInput").addEventListener("input",e=>{
  const q=e.target.value.trim().toLowerCase();
  displayCars(cars.filter(car=>(car.name+" "+car.type).toLowerCase().includes(q)));
});

const detailModal=document.getElementById("detailModal");
carGrid.addEventListener("click",e=>{
  const button=e.target.closest("button[data-car]");
  if(!button)return;
  const car=cars.find(item=>item.name===button.dataset.car);
  if(!car)return;
  document.getElementById("detailImage").src=car.image;
  document.getElementById("detailImage").alt=car.name;
  document.getElementById("detailTitle").textContent=car.name;
  document.getElementById("detailPrice").textContent=car.price;
  document.getElementById("detailDescription").textContent=car.description;
  const message=encodeURIComponent("Halo LUXETIME, saya tertarik dengan "+car.name+". Mohon informasi lebih lanjut.");
  document.getElementById("detailBuy").href="https://wa.me/"+WHATSAPP_NUMBER+"?text="+message;
  detailModal.classList.remove("hidden");
});
function closeDetail(){detailModal.classList.add("hidden");}
document.getElementById("closeDetail").addEventListener("click",closeDetail);


// KERANJANG BELANJA: disimpan di browser agar tetap ada setelah halaman di-refresh.
const CART_STORAGE_KEY="luxetime_cart_v1";
let cart=[];
try{cart=JSON.parse(localStorage.getItem(CART_STORAGE_KEY)||"[]");if(!Array.isArray(cart))cart=[];}catch{cart=[];}
const cartModal=document.getElementById("cartModal");
const cartItems=document.getElementById("cartItems");
const cartCount=document.getElementById("cartCount");
const cartTotal=document.getElementById("cartTotal");
const rupiah=value=>"Rp "+Math.round(value).toLocaleString("id-ID");
function saveCart(){localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(cart));renderCart();}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.quantity,0);
  cartCount.textContent=count;
  const countLabel=document.getElementById("cartCountLabel");
  if(countLabel)countLabel.textContent=count+" ITEM"+(count===1?"":"S");
  if(!cart.length){cartItems.innerHTML='<p class="cart-empty">Keranjang masih kosong. Tambahkan mobil dari koleksi kami.</p>';}
  else{
    cartItems.innerHTML=cart.map(item=>{
      const car=cars.find(c=>c.name===item.name);
      if(!car)return "";
      const price=Number(car.price.replace(/[^0-9]/g,""));
      return `<div class="cart-row">
        <img src="${car.image}" alt="${car.name}">
        <div class="cart-row-info"><strong>${car.name}</strong><span>${car.price}</span>
          <div class="quantity-controls"><button type="button" data-qty="-1" data-name="${car.name}" aria-label="Kurangi jumlah">−</button><b>${item.quantity}</b><button type="button" data-qty="1" data-name="${car.name}" aria-label="Tambah jumlah">+</button><button type="button" class="remove-item" data-remove="${car.name}">HAPUS</button></div>
        </div>
      </div>`;
    }).join("");
  }
  const total=cart.reduce((sum,item)=>{const car=cars.find(c=>c.name===item.name);return sum+(car?Number(car.price.replace(/[^0-9]/g,""))*item.quantity:0);},0);
  cartTotal.textContent=rupiah(total);
  document.getElementById("checkoutCart").disabled=!cart.length;
}
function addToCart(name){
  const found=cart.find(item=>item.name===name);
  if(found)found.quantity+=1;else cart.push({name,quantity:1});
  saveCart();
  const oldText=document.querySelector('[data-add-cart="'+CSS.escape(name)+'"]');
  if(oldText){const original=oldText.textContent;oldText.textContent="✓ DITAMBAHKAN";setTimeout(()=>{oldText.textContent=original;},1300);}
}
carGrid.addEventListener("click",e=>{
  const addButton=e.target.closest("[data-add-cart]");
  if(addButton){addToCart(addButton.dataset.addCart);return;}
});
document.getElementById("cartOpen").addEventListener("click",()=>{renderCart();cartModal.classList.remove("hidden");});
function closeCart(){cartModal.classList.add("hidden");}
document.getElementById("closeCart").addEventListener("click",closeCart);
document.querySelectorAll("[data-close='cart']").forEach(el=>el.addEventListener("click",closeCart));
cartItems.addEventListener("click",e=>{
  const qty=e.target.closest("[data-qty]");
  const remove=e.target.closest("[data-remove]");
  if(qty){
    const item=cart.find(row=>row.name===qty.dataset.name);
    if(item){item.quantity+=Number(qty.dataset.qty);if(item.quantity<=0)cart=cart.filter(row=>row.name!==item.name);saveCart();}
  }
  if(remove){cart=cart.filter(row=>row.name!==remove.dataset.remove);saveCart();}
});
document.getElementById("checkoutCart").addEventListener("click",async()=>{
  if(!cart.length)return;
  const orderMessage=document.getElementById("orderMessage");
  const name=document.getElementById("orderCustomerName").value.trim();
  const phone=document.getElementById("orderCustomerPhone").value.trim();
  orderMessage.style.color="#9b3e32";
  if(!name||!phone){orderMessage.textContent="Isi nama lengkap dan nomor WhatsApp terlebih dahulu.";return;}
  const {data:sessionData,error:sessionError}=await db.auth.getSession();
  if(sessionError||!sessionData.session?.user){orderMessage.textContent="Silakan login terlebih dahulu agar pesanan bisa dicatat.";openAuth();return;}
  const user=sessionData.session.user;
  const items=cart.map(item=>{const car=cars.find(c=>c.name===item.name);return car?{name:car.name,quantity:item.quantity,unit_price:Number(car.price.replace(/[^0-9]/g,"")),price_label:car.price}:null;}).filter(Boolean);
  const total=items.reduce((sum,item)=>sum+item.unit_price*item.quantity,0);
  const submit=document.getElementById("checkoutCart");
  // Buka tab WhatsApp secara langsung dari klik pengguna agar tidak diblokir browser.
  const whatsappWindow=window.open("about:blank","_blank");
  submit.disabled=true;submit.querySelector("span").textContent="MENYIMPAN PESANAN...";
  try{
    const {data:order,error}=await db.from("orders").insert({
      customer_id:user.id,customer_name:name,customer_email:user.email||"",customer_phone:phone,items,total
    }).select("id").single();
    if(error)throw error;
    const lines=items.map(item=>"- "+item.name+" x"+item.quantity+" ("+item.price_label+")");
    const message=encodeURIComponent("Halo LUXETIME, pesanan saya sudah tercatat.\nNomor pesanan: "+order.id+"\nNama: "+name+"\nWhatsApp: "+phone+"\n"+lines.join("\n")+"\nEstimasi total: "+rupiah(total)+"\nMohon konfirmasi ketersediaan dan proses selanjutnya.");
    if(whatsappWindow)whatsappWindow.location.href="https://wa.me/"+WHATSAPP_NUMBER+"?text="+message;
    cart=[];saveCart();orderMessage.style.color="#28734b";orderMessage.textContent="Pesanan berhasil dicatat! Detail diteruskan ke WhatsApp.";
  }catch(error){
    if(whatsappWindow)whatsappWindow.close();
    orderMessage.style.color="#9b3e32";
    orderMessage.textContent=error.message?.includes("orders")||error.code==="42P01"?"Tabel pesanan belum disiapkan. Jalankan SQL setup di Supabase terlebih dahulu.":"Pesanan belum tersimpan: "+(error.message||"Terjadi kesalahan.");
  }finally{
    submit.disabled=!cart.length;submit.querySelector("span").textContent="KONFIRMASI VIA WHATSAPP";
  }
});
renderCart();


const authModal=document.getElementById("authModal");
const authMessage=document.getElementById("authMessage");
let mode="login";
function openAuth(){authMessage.textContent="";authModal.classList.remove("hidden");}
function closeAuth(){authModal.classList.add("hidden");}
document.getElementById("loginOpen").addEventListener("click",openAuth);
document.getElementById("closeAuth").addEventListener("click",closeAuth);
document.getElementById("switchAuth").addEventListener("click",()=>{
  mode=mode==="login"?"signup":"login";
  document.getElementById("authTitle").textContent=mode==="login"?"Welcome back.":"Create your account.";
  document.getElementById("authIntro").textContent=mode==="login"?"Masuk untuk melanjutkan pengalaman Anda.":"Daftar untuk menikmati pengalaman LUXETIME.";
  document.getElementById("authSubmit").textContent=mode==="login"?"LOGIN":"REGISTER";
  document.getElementById("authPassword").autocomplete=mode==="login"?"current-password":"new-password";
  document.getElementById("switchAuth").textContent=mode==="login"?"Daftar sekarang":"Login";
  authMessage.textContent="";
});

document.getElementById("authForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const email=document.getElementById("authEmail").value.trim();
  const password=document.getElementById("authPassword").value;
  const submit=document.getElementById("authSubmit");
  submit.disabled=true;submit.textContent="PLEASE WAIT...";authMessage.textContent="";
  try{
    const result=mode==="login"
      ?await db.auth.signInWithPassword({email,password})
      :await db.auth.signUp({email,password});
    if(result.error)throw result.error;
    if(mode==="signup"&&!result.data.session){
      authMessage.style.color="#28734b";
      authMessage.textContent="Pendaftaran berhasil. Silakan cek email untuk verifikasi akun.";
    }else{
      authMessage.style.color="#28734b";authMessage.textContent="Berhasil masuk!";
      setTimeout(closeAuth,700);
    }
  }catch(error){
    authMessage.style.color="#9b3e32";
    authMessage.textContent=error.message||"Terjadi kesalahan. Silakan coba lagi.";
  }finally{
    submit.disabled=false;submit.textContent=mode==="login"?"LOGIN":"REGISTER";
  }
});



// ADMIN DASHBOARD — akses UI dibatasi, dan keamanan data tetap ditegakkan oleh RLS Supabase.
const ADMIN_EMAIL="tempangggg@gmail.com";
const adminOpen=document.getElementById("adminOpen");
const adminModal=document.getElementById("adminModal");
const adminMessage=document.getElementById("adminMessage");
const ordersBody=document.getElementById("ordersBody");
const orderStatuses=["Menunggu","Diproses","Selesai","Dibatalkan"];
let currentAdmin=false;
function renderAccount(user){
  const name=user?.user_metadata?.full_name||user?.user_metadata?.name||user?.email||"";
  const userLabel=document.getElementById("authUser");
  const loginButton=document.getElementById("loginOpen");
  const logoutButton=document.getElementById("logoutButton");
  userLabel.textContent=user?"Hi, "+name:"";
  userLabel.hidden=!user;loginButton.hidden=!!user;logoutButton.hidden=!user;
  currentAdmin=!!user&&String(user.email||"").toLowerCase()===ADMIN_EMAIL;
  adminOpen.hidden=!currentAdmin;
  if(!currentAdmin)adminModal.classList.add("hidden");
}
async function loadAdminOrders(){
  adminMessage.style.color="#9b3e32";
  adminMessage.textContent="Memuat data pesanan...";
  ordersBody.innerHTML='<tr><td colspan="5">Memuat pesanan...</td></tr>';
  const {data:orders,error}=await db.from("orders").select("*").order("created_at",{ascending:false});
  if(error){adminMessage.textContent="Gagal memuat pesanan: "+error.message;ordersBody.innerHTML='<tr><td colspan="5">Tidak dapat memuat data.</td></tr>';return;}
  adminMessage.textContent="";
  const rows=orders||[];
  document.getElementById("statOrders").textContent=rows.length;
  document.getElementById("statPending").textContent=rows.filter(o=>o.status==="Menunggu").length;
  document.getElementById("statRevenue").textContent=rupiah(rows.reduce((sum,o)=>sum+Number(o.total||0),0));
  if(!rows.length){ordersBody.innerHTML='<tr><td colspan="5">Belum ada pesanan masuk.</td></tr>';return;}
  ordersBody.innerHTML=rows.map(order=>{
    const items=Array.isArray(order.items)?order.items:[];
    const details=items.map(item=>'<span class="order-item-line">'+escapeHtml(item.name||"Mobil")+' × '+Number(item.quantity||1)+'</span>').join("");
    const date=new Date(order.created_at).toLocaleString("id-ID");
    return '<tr><td>'+escapeHtml(date)+'</td><td><strong>'+escapeHtml(order.customer_name)+'</strong><small>'+escapeHtml(order.customer_email||"")+'</small><small>'+escapeHtml(order.customer_phone)+'</small></td><td>'+details+'</td><td><strong>'+rupiah(Number(order.total||0))+'</strong></td><td><select data-order-status="'+escapeHtml(order.id)+'" aria-label="Status pesanan">'+orderStatuses.map(status=>'<option value="'+status+'" '+(order.status===status?"selected":"")+'>'+status+'</option>').join("")+'</select></td></tr>';
  }).join("");
}
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
adminOpen.addEventListener("click",()=>{if(!currentAdmin)return;adminModal.classList.remove("hidden");loadAdminOrders();});
function closeAdmin(){adminModal.classList.add("hidden");}
document.getElementById("closeAdmin").addEventListener("click",closeAdmin);
document.querySelectorAll("[data-close='admin']").forEach(el=>el.addEventListener("click",closeAdmin));
ordersBody.addEventListener("change",async event=>{
  const select=event.target.closest("[data-order-status]");
  if(!select||!currentAdmin)return;
  select.disabled=true;
  const {error}=await db.from("orders").update({status:select.value}).eq("id",select.dataset.orderStatus);
  select.disabled=false;
  if(error){adminMessage.textContent="Status gagal diperbarui: "+error.message;return;}
  adminMessage.style.color="#28734b";adminMessage.textContent="Status pesanan berhasil diperbarui.";
  await loadAdminOrders();
});

function renderAccount(user){
  const name=user?.user_metadata?.full_name||user?.user_metadata?.name||user?.email||"";
  const userLabel=document.getElementById("authUser");
  const loginButton=document.getElementById("loginOpen");
  const logoutButton=document.getElementById("logoutButton");
  userLabel.textContent=user?"Hi, "+name:"";
  userLabel.hidden=!user;loginButton.hidden=!!user;logoutButton.hidden=!user;
}
document.getElementById("logoutButton").addEventListener("click",async()=>{
  const button=document.getElementById("logoutButton");
  button.disabled=true;
  const {error}=await db.auth.signOut();
  if(error){alert("Gagal logout: "+error.message);button.disabled=false;return;}
  renderAccount(null);button.disabled=false;
});
db.auth.getSession().then(({data,error})=>{
  if(error){console.error("Gagal memeriksa sesi:",error);return;}
  renderAccount(data.session?.user||null);
});
db.auth.onAuthStateChange((_event,session)=>renderAccount(session?.user||null));

document.querySelectorAll("[data-close='auth']").forEach(el=>el.addEventListener("click",closeAuth));
document.querySelectorAll("[data-close='detail']").forEach(el=>el.addEventListener("click",closeDetail));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeAuth();closeDetail();closeAdmin();}});
const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
