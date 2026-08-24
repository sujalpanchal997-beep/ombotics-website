import { useMemo, useState } from "react";

type Product = {
  id: string; name: string; price: number; category: string; sub: string;
  image: string; badge?: string; stock: number; rating: number; reviews: number;
  desc: string; specs: string[];
};

const WA = "917224996889";
const PHONE = "+91 72249 96889";
const EMAIL = "sujalpanchal997@gmail.com";

const categories = [
  ["Development Boards","Arduino • ESP32 • ESP8266 • Raspberry Pi"],
  ["Sensors","IR • Ultrasonic • PIR • Gas • Temperature"],
  ["Motors & Drivers","DC • N20 • Servo • Stepper • L298N"],
  ["Modules & Displays","OLED • LCD • Relay • Bluetooth • WiFi"],
  ["Electronic Components","Resistors • LEDs • Diodes • ICs"],
  ["Robotics Kits","Line Follower • Obstacle • Arduino • Arm"],
  ["Power & Batteries","Li-ion • Adapters • Buck • Holders"],
  ["3D Printing","Filament • Nozzles • Hotend • Parts"],
];

const products: Product[] = [
  ["P001","Arduino UNO R3",250,"Development Boards","Arduino","Arduino+UNO+R3","BESTSELLER",25,4.8,126,"ATmega328P board for robotics, automation and educational projects.",["ATmega328P","16 MHz","14 Digital I/O","6 Analog"]],
  ["P002","ESP32 WiFi + Bluetooth Dev Board",300,"Development Boards","ESP32","ESP32+Dev+Board","POPULAR",18,4.7,98,"Powerful WiFi and Bluetooth development board for IoT and robotics.",["Dual Core","WiFi","Bluetooth","34 GPIO"]],
  ["P003","ESP32-CAM Camera Module",650,"Development Boards","ESP32","ESP32-CAM","NEW",12,4.6,57,"Compact ESP32 camera board for vision and robotics projects.",["OV2640","WiFi","Bluetooth","Camera"]],
  ["P004","IR Obstacle Sensor Module",40,"Sensors","IR Sensors","IR+Sensor","",80,4.5,210,"Infrared obstacle sensor for line followers and robots.",["3-5V","Digital Out","Adjustable","IR LED"]],
  ["P005","HC-SR04 Ultrasonic Sensor",120,"Sensors","Ultrasonic","HC-SR04","POPULAR",50,4.7,184,"Distance sensor with approximately 2-400 cm range.",["2-400 cm","5V","Trigger/Echo","HC-SR04"]],
  ["P006","MG996R Metal Gear Servo",280,"Motors & Drivers","Servo Motors","MG996R+Servo","",35,4.6,89,"High torque metal gear servo for robotic mechanisms.",["Metal Gear","High Torque","180°","5-7.2V"]],
  ["P007","L298N Dual H-Bridge Motor Driver",110,"Motors & Drivers","Motor Drivers","L298N","",60,4.4,152,"Dual-channel motor driver for controlling DC motors.",["2 Channels","5-35V","H-Bridge","DC Motors"]],
  ["P008","0.96 inch OLED I2C Display",130,"Modules & Displays","OLED","OLED+0.96","",30,4.6,71,"Compact I2C OLED for dashboards and embedded projects.",["128x64","I2C","0.96 inch","3.3-5V"]],
  ["P009","5V 2-Channel Relay Module",95,"Electronic Components","Relays","2CH+Relay","",45,4.5,64,"Two-channel relay module for switching pumps and appliances.",["2 Channel","5V","Optocoupler","NO/NC"]],
  ["P010","Line Follower Robot DIY Kit",799,"Robotics Kits","Line Follower","Line+Follower+Kit","KIT",20,4.9,42,"Beginner-friendly kit for building a line follower robot.",["Arduino","IR Sensors","2 Motors","Chassis"]],
  ["P011","Obstacle Avoiding Robot Kit",999,"Robotics Kits","Obstacle Avoiding","Obstacle+Robot+Kit","KIT",15,4.8,31,"Complete educational kit for autonomous obstacle avoidance.",["Ultrasonic","Arduino","Driver","Chassis"]],
  ["P012","12V 1A DC Adapter",180,"Power & Batteries","Adapters","12V+Adapter","",25,4.5,28,"Regulated power adapter for boards, motors and modules.",["12V","1A","DC Output","Regulated"]],
].map((p: any) => ({
  id:p[0], name:p[1], price:p[2], category:p[3], sub:p[4],
  image:`https://placehold.co/700x600/f4f8fb/0b8db8?text=${p[5]}`,
  badge:p[6] || undefined, stock:p[7], rating:p[8], reviews:p[9], desc:p[10], specs:p[11]
}));

const money = (n:number) => `₹${n.toLocaleString("en-IN")}`;

function Stars({r}:{r:number}) { return <span className="stars">★★★★★ <b>{r.toFixed(1)}</b></span>; }

function Card({p,onAdd,onView}:{p:Product;onAdd:(p:Product)=>void;onView:(p:Product)=>void}) {
  return <article className="card">
    <button className="pic" onClick={()=>onView(p)}><img src={p.image} alt={p.name}/>{p.badge&&<i>{p.badge}</i>}</button>
    <div className="body"><small>{p.category}</small><h3 onClick={()=>onView(p)}>{p.name}</h3>
      <Stars r={p.rating}/><em className="reviews"> ({p.reviews})</em>
      <p>{p.desc}</p><div className="chips">{p.specs.slice(0,3).map(x=><span key={x}>{x}</span>)}</div>
      <div className="bottom"><div><strong>{money(p.price)}</strong></div><button onClick={()=>onAdd(p)}>+ ADD</button></div>
      <label>✓ In stock ({p.stock})</label>
    </div>
  </article>;
}

export default function App(){
  const [shop,setShop]=useState(false),[q,setQ]=useState(""),[cat,setCat]=useState("All");
  const [sort,setSort]=useState("featured"),[cart,setCart]=useState<{p:Product;q:number}[]>([]);
  const [cartOpen,setCartOpen]=useState(false),[menu,setMenu]=useState(false),[selected,setSelected]=useState<Product|null>(null);

  const list=useMemo(()=>{let a=products.filter(p=>(!q||`${p.name} ${p.category} ${p.sub}`.toLowerCase().includes(q.toLowerCase()))&&(cat==="All"||p.category===cat||p.sub===cat));
    if(sort==="low")a.sort((x,y)=>x.price-y.price); if(sort==="high")a.sort((x,y)=>y.price-x.price); if(sort==="rating")a.sort((x,y)=>y.rating-x.rating); return a;
  },[q,cat,sort]);

  const count=cart.reduce((s,x)=>s+x.q,0), total=cart.reduce((s,x)=>s+x.p.price*x.q,0);
  const go=(c="All")=>{setCat(c);setShop(true);setMenu(false);scrollTo(0,0)};
  const add=(p:Product)=>{setCart(a=>{const f=a.find(x=>x.p.id===p.id);return f?a.map(x=>x.p.id===p.id?{...x,q:x.q+1}:x):[...a,{p,q:1}]});setCartOpen(true)};
  const qty=(id:string,d:number)=>setCart(a=>a.map(x=>x.p.id===id?{...x,q:x.q+d}:x).filter(x=>x.q>0));
  const waOrder=()=>{const lines=cart.map(x=>`• ${x.p.name} x${x.q} — ${money(x.p.price*x.q)}`).join("\n");open(`https://wa.me/${WA}?text=${encodeURIComponent(`*Ombotics Order*\\n\\n${lines}\\n\\n*Total: ${money(total)}*`)}`,"_blank")};

  return <div className="app">
    <div className="top">🚚 Pan-India Delivery <span>Robotics • Electronics • 3D Printing</span><span>WhatsApp +91 72249 96889</span></div>
    <header><button className="logo" onClick={()=>{setShop(false);scrollTo(0,0)}}><b>OM</b> OMB<span>OTICS</span></button>
      <form onSubmit={e=>{e.preventDefault();go()}}><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search Arduino, ESP32, sensors, motors..."/><button>⌕</button></form>
      <div className="actions"><a href={`https://wa.me/${WA}`} target="_blank">💬</a><button onClick={()=>setCartOpen(true)}>🛒 Cart {count>0&&<b>{count}</b>}</button><button className="hamb" onClick={()=>setMenu(!menu)}>☰</button></div>
    </header>
    <nav className={menu?"open":""}><button onClick={()=>go()}>SHOP ALL</button>{categories.slice(0,6).map(c=><button key={c[0]} onClick={()=>go(c[0])}>{c[0]}</button>)}<button onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>CONTACT</button></nav>

    {!shop ? <main>
      <section className="hero"><div><small>// OMBOTICS ROBOTICS & ELECTRONICS</small><h1>BUILD.<br/><span>CREATE.</span><br/>INNOVATE.</h1><p>Robotics kits, electronic components, 3D printing and automation solutions for students, makers, engineers and businesses across India.</p><button className="primary" onClick={()=>go()}>SHOP COMPONENTS →</button><button className="secondary" onClick={()=>document.getElementById("services")?.scrollIntoView({behavior:"smooth"})}>OUR SERVICES</button>
        <div className="stats"><b>100+<small>PRODUCTS</small></b><b>500+<small>PROJECTS</small></b><b>50+<small>WORKSHOPS</small></b><b>INDIA<small>DELIVERY</small></b></div></div>
        <div className="hero-img"><img src="https://placehold.co/900x650/07111f/0db6ed?text=ROBOTICS+%26+AUTOMATION"/></div></section>

      <section><div className="heading"><small>// SHOP BY CATEGORY</small><h2>EXPLORE <span>CATEGORIES</span></h2><button onClick={()=>go()}>VIEW ALL →</button></div>
        <div className="cats">{categories.map(c=><button key={c[0]} onClick={()=>go(c[0])}><b>{c[0][0]}</b><strong>{c[0]}</strong><small>{c[1]}</small><i>SHOP →</i></button>)}</div></section>

      <section className="light"><div className="heading"><small>// HANDPICKED FOR YOU</small><h2>FEATURED <span>PRODUCTS</span></h2><button onClick={()=>go()}>SHOP ALL →</button></div><div className="grid">{products.slice(0,8).map(p=><Card key={p.id} p={p} onAdd={add} onView={setSelected}/>)}</div></section>

      <section id="services"><div className="heading"><small>// BEYOND COMPONENTS</small><h2>OUR <span>SERVICES</span></h2></div><div className="services">{[["🤖","Robotics Kits","Complete DIY kits for students and makers."],["🖨️","3D Printing","FDM and resin printing for prototypes and parts."],["🎓","Workshops","Hands-on robotics and electronics training."],["⚡","Automation","IoT, home automation and custom robotics."]].map(x=><article key={x[1]}><b>{x[0]}</b><h3>{x[1]}</h3><p>{x[2]}</p><a href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi Ombotics, I need information about "+x[1])}`} target="_blank">INQUIRE →</a></article>)}</div></section>

      <section className="dark" id="workshops"><div><small>// LEARN & BUILD</small><h2>ROBOTICS & 3D PRINTING <span>WORKSHOPS</span></h2><p>Practical programs for schools, colleges, clubs and teams. Learn by building real projects.</p><a className="primary link" href={`https://wa.me/${WA}?text=Hi Ombotics, I want to book a robotics workshop.`} target="_blank">BOOK A WORKSHOP →</a></div><div className="bigstat"><b>50+</b><span>WORKSHOPS / SESSIONS</span></div></section>

      <section className="about"><div><small>// THE TEAM</small><h2>BEHIND <span>OMBOTICS</span></h2><p>Ombotics makes robotics, electronics and automation accessible to students, makers, engineers and businesses.</p></div><div className="people"><article><b>SP</b><div><small>FOUNDER</small><h3>Sujal Panchal</h3><p>Leading Ombotics' product and technology vision.</p></div></article><article><b>AM</b><div><small>CO-FOUNDER</small><h3>Aaditya Mulewa</h3><p>Co-leading growth, projects and robotics initiatives.</p></div></article></div></section>

      <section className="contact" id="contact"><div><small>// GET IN TOUCH</small><h2>CONTACT <span>OMBOTICS</span></h2><p>Need a component, kit, custom 3D print or complete project?</p></div><div className="contacts"><a href={`https://wa.me/${WA}`} target="_blank">💬 WhatsApp<br/><b>+91 72249 96889</b></a><a href={`tel:${PHONE}`}>📞 Call<br/><b>+91 72249 96889</b></a><a href={`mailto:${EMAIL}`}>✉ Email<br/><b>{EMAIL}</b></a></div></section>
    </main> :
    <main className="shop"><aside><b>SHOP BY CATEGORY</b><button className={cat==="All"?"active":""} onClick={()=>setCat("All")}>All Products</button>{categories.map(c=><button key={c[0]} className={cat===c[0]?"active":""} onClick={()=>setCat(c[0])}>{c[0]}</button>)}</aside>
      <section><small>// OMBOTICS STORE</small><div className="shop-title"><div><h1>{cat==="All"?"ALL PRODUCTS":cat.toUpperCase()}</h1><p>{list.length} products found</p></div><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price Low → High</option><option value="high">Price High → Low</option><option value="rating">Top Rated</option></select></div><div className="grid">{list.map(p=><Card key={p.id} p={p} onAdd={add} onView={setSelected}/>)}</div></section>
    </main>}

    <footer><div><b>OM<span>BOTICS</span></b><p>Engineering the future of robotics and electronics.</p></div><div><h4>SHOP</h4><button onClick={()=>go()}>All Products</button><button onClick={()=>go("Development Boards")}>Development Boards</button><button onClick={()=>go("Sensors")}>Sensors</button><button onClick={()=>go("Robotics Kits")}>Robotics Kits</button></div><div><h4>CONTACT</h4><a href={`https://wa.me/${WA}`}>WhatsApp</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><span>+91 72249 96889</span></div></footer>

    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}><div className="drawhead"><h2>YOUR CART</h2><button onClick={()=>setCartOpen(false)}>✕</button></div>{!cart.length?<div className="empty">🛒<p>Your cart is empty</p><button className="primary" onClick={()=>{setCartOpen(false);go()}}>START SHOPPING</button></div>:<><div className="cartitems">{cart.map(x=><div className="cartitem" key={x.p.id}><img src={x.p.image}/><div><b>{x.p.name}</b><small>{money(x.p.price)}</small><div><button onClick={()=>qty(x.p.id,-1)}>−</button> {x.q} <button onClick={()=>qty(x.p.id,1)}>+</button></div></div><strong>{money(x.p.price*x.q)}</strong></div>)}</div><div className="total"><span>Total</span><b>{money(total)}</b></div><button className="primary full" onClick={waOrder}>ORDER VIA WHATSAPP →</button></>}</aside></div>}

    {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>✕</button><img src={selected.image}/><div><small>{selected.category} / {selected.sub}</small><h2>{selected.name}</h2><Stars r={selected.rating}/><p>{selected.desc}</p><h3>{money(selected.price)}</h3><div className="modalchips">{selected.specs.map(s=><span key={s}>✓ {s}</span>)}</div><button className="primary full" onClick={()=>{add(selected);setSelected(null)}}>ADD TO CART</button><a className="wa" href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi Ombotics, I want to buy "+selected.name)}`} target="_blank">💬 ASK ON WHATSAPP</a></div></div></div>}
  </div>
}
