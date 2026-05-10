// @ts-nocheck
import { useState, useEffect, useRef } from "react";

const G = "#B8972E";
const G2 = "#D4AF50";
const G3 = "#F0D080";
const CREAM = "#FDFAF4";
const CREAM2 = "#F5EFE0";
const CREAM3 = "#EDE3CC";
const DARK = "#1C1608";
const DARK2 = "#2E2410";
const MUTED = "#8A7A5A";
const WHITE = "#FFFFFF";

const ROOMS = [
  { id:1, name:"Deluxe Garden Room", type:"deluxe", price:249, size:"42 sqm", beds:"King", view:"Garden", img:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", amenities:["Free WiFi","Mini Bar","Rain Shower","Air Conditioning","Room Service"] },
  { id:2, name:"Superior Mountain Suite", type:"suite", price:420, size:"68 sqm", beds:"King + Sofa", view:"Mountain", img:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80", amenities:["Butler Service","Jacuzzi","Private Balcony","Smart TV","Premium Minibar"] },
  { id:3, name:"Presidential Villa", type:"villa", price:890, size:"145 sqm", beds:"King + Twin", view:"Panoramic", img:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", amenities:["Private Pool","Personal Chef","Helipad Access","Home Theater","Wellness Suite"] },
  { id:4, name:"Skyline Penthouse", type:"suite", price:650, size:"95 sqm", beds:"King", view:"360° City", img:"https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80", amenities:["Rooftop Terrace","Cocktail Bar","Panoramic Bath","Concierge","Airport Transfer"] },
  { id:5, name:"Forest Retreat Cabin", type:"deluxe", price:320, size:"55 sqm", beds:"Queen", view:"Forest", img:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80", amenities:["Fireplace","Outdoor Shower","Hammock","Organic Breakfast","Nature Walks"] },
  { id:6, name:"Lagoon Water Villa", type:"villa", price:1100, size:"180 sqm", beds:"King + Day Bed", view:"Lagoon", img:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80", amenities:["Overwater Deck","Direct Lagoon Access","Private Chef","Snorkeling Gear","Sunset Cruises"] },
];

const HERO_IMGS = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=90",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=90",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=90",
];

const TESTIMONIALS = [
  { name:"Sophia Laurent", role:"Travel Writer, Paris", text:"Aurora Crest redefined my understanding of luxury. Every detail, from the hand-stitched linens to the curated scent in the lobby, spoke of unparalleled refinement.", avatar:"SL" },
  { name:"James Whitfield", role:"CEO, London", text:"The Presidential Villa exceeded every expectation. The team anticipated our needs before we voiced them. Truly the pinnacle of hospitality.", avatar:"JW" },
  { name:"Priya Mehta", role:"Architect, Mumbai", text:"As someone who appreciates design, Aurora Crest is a masterpiece. The architecture harmonizes with nature in a way that feels both grand and intimate.", avatar:"PM" },
];

const AMENITIES = [
  { icon:"🏊", title:"Infinity Pool", desc:"Heated saltwater pool overlooking the valley" },
  { icon:"🧘", title:"Wellness Spa", desc:"Award-winning treatments with organic ingredients" },
  { icon:"🍽️", title:"Fine Dining", desc:"Three Michelin-starred restaurant experience" },
  { icon:"🎾", title:"Sports Club", desc:"Tennis, golf, and adventure activities" },
  { icon:"🚁", title:"Helipad", desc:"Private helicopter transfers available" },
  { icon:"📚", title:"Library Lounge", desc:"Curated collection in a whisky-bar setting" },
];

const SPA_SERVICES = [
  { name:"Royal Hammam Ritual", duration:"120 min", price:"$280", desc:"Traditional steam bath with black soap and kessa exfoliation" },
  { name:"Alpine Thermal Journey", duration:"90 min", price:"$220", desc:"Hot and cold mineral pools with aromatherapy" },
  { name:"Signature Gold Facial", duration:"75 min", price:"$195", desc:"24-karat gold leaf anti-aging facial treatment" },
  { name:"Deep Tissue Therapy", duration:"60 min", price:"$160", desc:"Targeted muscle release with warm volcanic stones" },
];

const EVENTS = [
  { title:"Luxury Weddings", icon:"💍", desc:"Bespoke ceremonies for up to 500 guests across three stunning venues", capacity:"500 guests", img:"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80" },
  { title:"Corporate Retreats", icon:"💼", desc:"State-of-the-art conference facilities with dedicated event coordinators", capacity:"300 delegates", img:"https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80" },
  { title:"Private Galas", icon:"🥂", desc:"Exclusive gala dinners under the stars with world-class entertainment", capacity:"200 guests", img:"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80" },
];

const GALLERY_IMGS = [
  { url:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80", cat:"hotel", span:2 },
  { url:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80", cat:"rooms", span:1 },
  { url:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", cat:"dining", span:1 },
  { url:"https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80", cat:"spa", span:1 },
  { url:"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80", cat:"events", span:2 },
  { url:"https://images.unsplash.com/photo-1455587734955-081b22074882?w=600&q=80", cat:"hotel", span:1 },
  { url:"https://images.unsplash.com/photo-1498503403619-e39e4b7b74ba?w=600&q=80", cat:"spa", span:1 },
  { url:"https://images.unsplash.com/photo-1551882547-ff40c4fe1fa7?w=600&q=80", cat:"rooms", span:1 },
];

const NAV_ITEMS = ["Home","Rooms","Dining","Spa","Events","Gallery","Contact"];

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{background:${CREAM};color:${DARK};font-family:'Montserrat',sans-serif;}
  .serif{font-family:'Cormorant Garamond',serif;}
  .gold{color:${G};}

  .btn-gold{
    background:${G};color:${WHITE};border:none;
    padding:13px 34px;font-family:'Montserrat',sans-serif;
    font-weight:500;letter-spacing:3px;font-size:10px;
    text-transform:uppercase;cursor:pointer;transition:all 0.35s;
    position:relative;overflow:hidden;
  }
  .btn-gold:hover{background:${G2};transform:translateY(-2px);box-shadow:0 8px 24px rgba(184,151,46,0.35);}

  .btn-outline{
    background:transparent;color:${G};
    border:1px solid ${G};padding:12px 34px;
    font-family:'Montserrat',sans-serif;font-weight:500;
    letter-spacing:3px;font-size:10px;text-transform:uppercase;
    cursor:pointer;transition:all 0.35s;
  }
  .btn-outline:hover{background:${G};color:${WHITE};transform:translateY(-2px);}

  .btn-outline-dark{
    background:transparent;color:${DARK};
    border:1px solid ${G};padding:12px 34px;
    font-family:'Montserrat',sans-serif;font-weight:500;
    letter-spacing:3px;font-size:10px;text-transform:uppercase;
    cursor:pointer;transition:all 0.35s;
  }
  .btn-outline-dark:hover{background:${G};color:${WHITE};}

  input,select,textarea{
    background:${WHITE};border:1px solid ${CREAM3};
    color:${DARK};padding:13px 18px;
    font-family:'Montserrat',sans-serif;font-size:13px;
    width:100%;outline:none;transition:border 0.3s;
  }
  input:focus,select:focus,textarea:focus{border-color:${G};}
  input::placeholder,textarea::placeholder{color:${MUTED};font-weight:300;}
  select option{background:${WHITE};}

  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:${CREAM};}
  ::-webkit-scrollbar-thumb{background:${G};}

  @keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
  .fade-up{animation:fadeUp 0.9s ease forwards;}

  @keyframes shimmer{0%,100%{opacity:1;}50%{opacity:0.7;}}

  .ornament{
    display:flex;align-items:center;gap:14px;justify-content:center;margin:12px 0;
  }
  .ornament::before,.ornament::after{
    content:'';flex:1;max-width:80px;height:1px;background:linear-gradient(to right,transparent,${G});
  }
  .ornament::after{background:linear-gradient(to left,transparent,${G});}

  .card-hover{transition:transform 0.35s,box-shadow 0.35s;}
  .card-hover:hover{transform:translateY(-6px);box-shadow:0 20px 50px rgba(184,151,46,0.12);}
`;

export default function App() {
  const [page, setPage] = useState("Home");
  const [heroIdx, setHeroIdx] = useState(0);
  const [roomFilter, setRoomFilter] = useState("all");
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([{ role:"assistant", text:"Welcome to Aurora Crest. I am Aurora, your personal concierge. How may I be of service?" }]);
  const [chatLoading, setChatLoading] = useState(false);
  const [bookingForm, setBookingForm] = useState({ checkin:"", checkout:"", guests:"2", room:ROOMS[0].name });
  const [floatBook, setFloatBook] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("all");
  const chatEndRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i+1)%HERO_IMGS.length), 5500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTestimonialIdx(i => (i+1)%TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior:"smooth" });
  }, [chatMessages]);

  const sendChat = async () => {
  if (!chatInput.trim()) return;

  setChatMessages(m => [
    ...m,
    { role: "user", text: chatInput },
    { role: "assistant", text: "Concierge service is currently unavailable." }
  ]);

  setChatInput("");
};

  const filteredRooms = roomFilter === "all" ? ROOMS : ROOMS.filter(r => r.type === roomFilter);
  const filteredGallery = galleryFilter === "all" ? GALLERY_IMGS : GALLERY_IMGS.filter(g => g.cat === galleryFilter);

  const S = {
    app:{ background:CREAM, color:DARK, minHeight:"100vh", fontFamily:"'Montserrat',sans-serif" },
    nav:{ position:"sticky", top:0, zIndex:200, background:"rgba(253,250,244,0.96)", borderBottom:`1px solid ${CREAM3}`, backdropFilter:"blur(16px)", padding:"0 48px", display:"flex", alignItems:"center", justifyContent:"space-between", height:76 },
    hero:{ position:"relative", height:640, overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center", textAlign:"center" },
    heroImg:{ position:"absolute", inset:0, backgroundImage:`url(${HERO_IMGS[heroIdx]})`, backgroundSize:"cover", backgroundPosition:"center", transition:"opacity 1.2s ease", filter:"brightness(0.38)" },
    heroOverlay:{ position:"absolute", inset:0, background:`linear-gradient(180deg, rgba(253,250,244,0.05) 0%, rgba(28,6,8,0.55) 100%)` },
    heroContent:{ position:"relative", zIndex:2, maxWidth:720, padding:"0 24px" },
    badge:{ display:"inline-flex", alignItems:"center", gap:10, color:G, fontSize:10, letterSpacing:4, textTransform:"uppercase", fontWeight:500, marginBottom:6 },
    goldLine:{ width:40, height:1, background:G, display:"inline-block" },
    section:{ padding:"96px 48px", maxWidth:1120, margin:"0 auto" },
    sectionTitle:{ textAlign:"center", marginBottom:56 },
    card:{ background:WHITE, border:`1px solid ${CREAM3}`, overflow:"hidden" },
    grid2:{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:28 },
    grid3:{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:28 },
    modal:{ position:"fixed", inset:0, background:"rgba(28,6,8,0.78)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", padding:20 },
    divider:{ width:1, height:32, background:G, margin:"0 auto" },
  };

  const GoldDivider = () => (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12, margin:"12px 0" }}>
      <div style={{ width:48, height:1, background:G, opacity:0.5 }} />
      <div style={{ width:6, height:6, background:G, transform:"rotate(45deg)", opacity:0.7 }} />
      <div style={{ width:48, height:1, background:G, opacity:0.5 }} />
    </div>
  );

  const SectionHeader = ({ badge, title, subtitle, light=false }) => (
    <div style={{ ...S.sectionTitle, color: light ? WHITE : DARK }}>
      <div style={{ ...S.badge, color:G, justifyContent:"center" }}>
        <span style={S.goldLine} />
        {badge}
        <span style={S.goldLine} />
      </div>
      <h2 className="serif" style={{ fontSize:46, fontWeight:300, lineHeight:1.2, margin:"8px 0 0", color: light ? WHITE : DARK }}>{title}</h2>
      {subtitle && <p style={{ marginTop:14, color: light ? "rgba(253,250,244,0.65)" : MUTED, fontSize:14, fontWeight:300, letterSpacing:0.5, maxWidth:540, margin:"14px auto 0" }}>{subtitle}</p>}
      <GoldDivider />
    </div>
  );

  const renderHome = () => (
    <div>
      {/* Hero */}
      <div style={S.hero}>
        <div style={S.heroImg} />
        <div style={S.heroOverlay} />
        <div style={S.heroContent} className="fade-up">
          <div style={{ ...S.badge, justifyContent:"center", color:G3, marginBottom:20 }}>
            <span style={{ ...S.goldLine, background:G3 }} />
            Est. 1987 · Alpine Luxury
            <span style={{ ...S.goldLine, background:G3 }} />
          </div>
          <h1 className="serif" style={{ fontSize:64, fontWeight:300, lineHeight:1.1, color:WHITE, marginBottom:8, letterSpacing:1 }}>
            Where Heaven<br/><em style={{ color:G3 }}>Meets Earth</em>
          </h1>
          <p style={{ fontSize:13, color:"rgba(253,250,244,0.65)", margin:"18px auto 36px", fontWeight:300, letterSpacing:2, maxWidth:480 }}>
            AURORA CREST RESORT &amp; SPA — A TIMELESS SANCTUARY
          </p>
          <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="btn-gold" onClick={()=>setFloatBook(true)}>Reserve Now</button>
            <button style={{ background:"transparent", color:WHITE, border:`1px solid rgba(253,250,244,0.5)`, padding:"12px 34px", fontFamily:"'Montserrat',sans-serif", fontWeight:500, letterSpacing:3, fontSize:10, textTransform:"uppercase", cursor:"pointer", transition:"all 0.35s" }} onClick={()=>setPage("Rooms")}
              onMouseEnter={e=>{e.target.style.borderColor=G3;e.target.style.color=G3;}}
              onMouseLeave={e=>{e.target.style.borderColor="rgba(253,250,244,0.5)";e.target.style.color=WHITE;}}>
              Explore Rooms
            </button>
          </div>
        </div>
        <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)", display:"flex", gap:10 }}>
          {HERO_IMGS.map((_,i) => (
            <div key={i} onClick={()=>setHeroIdx(i)} style={{ width:i===heroIdx?28:8, height:2, background:i===heroIdx?G3:"rgba(253,250,244,0.35)", cursor:"pointer", transition:"all 0.4s" }} />
          ))}
        </div>
      </div>

      {/* Intro strip */}
      <div style={{ background:G, padding:"22px 48px", display:"flex", justifyContent:"center", gap:64, flexWrap:"wrap" }}>
        {[["35+","Years of Excellence"],["14","Luxury Suites & Villas"],["3★","Michelin Recognition"],["#1","Rated Alpine Resort"]].map(([num,label]) => (
          <div key={label} style={{ textAlign:"center" }}>
            <div className="serif" style={{ fontSize:28, fontWeight:600, color:WHITE, lineHeight:1 }}>{num}</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.75)", letterSpacing:2, textTransform:"uppercase", marginTop:4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Intro */}
      <div style={{ ...S.section, textAlign:"center" }}>
        <SectionHeader badge="Our Legacy" title="A Legend of Luxury" />
        <p style={{ maxWidth:680, margin:"0 auto", color:MUTED, lineHeight:2, fontSize:15, fontWeight:300 }}>
          Nestled among ancient peaks and whispering pines, Aurora Crest has welcomed the world's most discerning guests since 1987.
          We believe luxury is not merely comfort — it is the art of anticipation, the poetry of detail,
          and the quiet confidence of a world perfectly arranged around you.
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:0, marginTop:56, border:`1px solid ${CREAM3}` }}>
          {[
            { img:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&q=80", label:"Accommodations" },
            { img:"https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&q=80", label:"Spa & Wellness" },
            { img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80", label:"Fine Dining" },
          ].map((item,i) => (
            <div key={i} style={{ position:"relative", aspectRatio:"1/0.75", overflow:"hidden", cursor:"pointer" }}
              onMouseEnter={e=>{e.currentTarget.querySelector("img").style.transform="scale(1.06)"; e.currentTarget.querySelector(".lbl").style.opacity=1;}}
              onMouseLeave={e=>{e.currentTarget.querySelector("img").style.transform="scale(1)"; e.currentTarget.querySelector(".lbl").style.opacity=0;}}>
              <img src={item.img} alt={item.label} style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.6s" }} />
              <div className="lbl" style={{ position:"absolute", inset:0, background:"rgba(28,6,8,0.45)", display:"flex", alignItems:"center", justifyContent:"center", opacity:0, transition:"opacity 0.4s" }}>
                <span className="serif" style={{ color:WHITE, fontSize:22, fontWeight:300, letterSpacing:2 }}>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div style={{ background:CREAM2, padding:"96px 48px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <SectionHeader badge="Resort Facilities" title="Curated Experiences" subtitle="Every facet of Aurora Crest is designed to indulge your senses and nourish your soul." />
          <div style={S.grid3}>
            {AMENITIES.map((a,i) => (
              <div key={i} className="card-hover" style={{ background:WHITE, border:`1px solid ${CREAM3}`, padding:"36px 28px", textAlign:"center", cursor:"default" }}>
                <div style={{ width:56, height:56, border:`1px solid ${G}`, margin:"0 auto 18px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{a.icon}</div>
                <h3 className="serif" style={{ fontSize:20, fontWeight:400, marginBottom:8, color:DARK }}>{a.title}</h3>
                <div style={{ width:28, height:1, background:G, margin:"8px auto 12px" }} />
                <p style={{ color:MUTED, fontSize:13, lineHeight:1.8, fontWeight:300 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Rooms */}
      <div style={S.section}>
        <SectionHeader badge="Accommodations" title="Rooms & Suites" subtitle="Each space is a private world of beauty, crafted to be your perfect refuge." />
        <div style={S.grid3}>
          {ROOMS.slice(0,3).map(room => (
            <div key={room.id} className="card-hover" style={{ ...S.card, cursor:"pointer" }} onClick={()=>setSelectedRoom(room)}>
              <div style={{ position:"relative", overflow:"hidden" }}>
                <img src={room.img} alt={room.name} style={{ width:"100%", height:210, objectFit:"cover", transition:"transform 0.5s" }}
                  onMouseEnter={e=>e.target.style.transform="scale(1.06)"}
                  onMouseLeave={e=>e.target.style.transform="scale(1)"} />
                <div style={{ position:"absolute", top:14, left:14, background:G, color:WHITE, padding:"4px 14px", fontSize:9, letterSpacing:3, fontWeight:600, textTransform:"uppercase" }}>{room.type}</div>
              </div>
              <div style={{ padding:"22px 22px 26px" }}>
                <h3 className="serif" style={{ fontSize:20, fontWeight:400, marginBottom:4 }}>{room.name}</h3>
                <p style={{ color:MUTED, fontSize:12, marginBottom:14, letterSpacing:0.5 }}>{room.size} · {room.view} View</p>
                <div style={{ width:28, height:1, background:G, marginBottom:14 }} />
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div><span className="serif" style={{ color:G, fontSize:26, fontWeight:400 }}>${room.price}</span><span style={{ color:MUTED, fontSize:11, marginLeft:4 }}>/ night</span></div>
                  <button className="btn-outline-dark" style={{ padding:"7px 18px", fontSize:9 }}>Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:44 }}>
          <button className="btn-gold" onClick={()=>setPage("Rooms")}>View All Accommodations</button>
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ background:DARK, padding:"96px 48px", textAlign:"center" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <SectionHeader badge="Guest Voices" title="Stories of Excellence" light />
          <div style={{ maxWidth:720, margin:"0 auto" }}>
            <div style={{ fontSize:64, color:G, lineHeight:1, marginBottom:8, fontFamily:"Georgia,serif", opacity:0.5 }}>"</div>
            <p className="serif" style={{ fontSize:22, fontWeight:300, lineHeight:1.8, color:"rgba(253,250,244,0.85)", fontStyle:"italic", marginBottom:36 }}>
              {TESTIMONIALS[testimonialIdx].text}
            </p>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:14 }}>
              <div style={{ width:48, height:48, borderRadius:"50%", background:"transparent", border:`1px solid ${G}`, display:"flex", alignItems:"center", justifyContent:"center", color:G, fontWeight:500, fontSize:13, fontFamily:"'Montserrat',sans-serif" }}>
                {TESTIMONIALS[testimonialIdx].avatar}
              </div>
              <div style={{ textAlign:"left" }}>
                <div style={{ fontWeight:500, fontSize:14, color:WHITE, letterSpacing:0.5 }}>{TESTIMONIALS[testimonialIdx].name}</div>
                <div style={{ color:G, fontSize:11, letterSpacing:1 }}>{TESTIMONIALS[testimonialIdx].role}</div>
              </div>
            </div>
            <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:28 }}>
              {TESTIMONIALS.map((_,i) => (
                <div key={i} onClick={()=>setTestimonialIdx(i)} style={{ width: i===testimonialIdx?24:7, height:2, background: i===testimonialIdx?G:"rgba(184,151,46,0.3)", cursor:"pointer", transition:"all 0.4s" }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Awards */}
      <div style={{ background:CREAM2, padding:"60px 48px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", textAlign:"center" }}>
          <div style={{ ...S.badge, justifyContent:"center", marginBottom:28 }}>
            <span style={S.goldLine} />Recognition & Awards<span style={S.goldLine} />
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:48, flexWrap:"wrap" }}>
            {["Forbes Travel Guide ★★★★★","Condé Nast Traveller Gold List","World's Best Spa — Tatler","Michelin ★★★ Restaurant","Virtuoso Preferred Property"].map((award,i) => (
              <div key={i} style={{ textAlign:"center" }}>
                <div style={{ color:G, fontSize:20, marginBottom:6 }}>✦</div>
                <div style={{ fontSize:11, color:MUTED, letterSpacing:1, maxWidth:120 }}>{award}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div style={{ ...S.section, textAlign:"center" }}>
        <SectionHeader badge="Stay Connected" title="Exclusive Privileges" subtitle="Subscribe for curated travel insights, member-only offers, and priority access to our seasonal retreats." />
        <div style={{ display:"flex", maxWidth:500, margin:"0 auto", gap:0 }}>
          <input placeholder="Your email address" style={{ borderRight:"none" }} />
          <button className="btn-gold" style={{ whiteSpace:"nowrap", padding:"13px 28px", fontSize:9, letterSpacing:3 }}>Subscribe</button>
        </div>
      </div>
    </div>
  );

  const renderRooms = () => (
    <div style={S.section}>
      <SectionHeader badge="Accommodations" title={"Rooms & Suites"} subtitle="From intimate garden retreats to expansive private villas — each space a world apart." />
      <div style={{ display:"flex", justifyContent:"center", gap:10, marginBottom:48, flexWrap:"wrap" }}>
        {["all","deluxe","suite","villa"].map(f => (
          <button key={f} onClick={()=>setRoomFilter(f)} style={{ padding:"9px 24px", border:`1px solid ${f===roomFilter?G:CREAM3}`, background: f===roomFilter?G:WHITE, color: f===roomFilter?WHITE:MUTED, fontFamily:"'Montserrat',sans-serif", fontSize:9, letterSpacing:2.5, textTransform:"uppercase", cursor:"pointer", transition:"all 0.3s", fontWeight:500 }}>
            {f==="all"?"All Rooms":f.charAt(0).toUpperCase()+f.slice(1)+"s"}
          </button>
        ))}
      </div>
      <div style={S.grid3}>
        {filteredRooms.map(room => (
          <div key={room.id} className="card-hover" style={{ ...S.card, cursor:"pointer" }} onClick={()=>setSelectedRoom(room)}>
            <div style={{ position:"relative", overflow:"hidden" }}>
              <img src={room.img} alt={room.name} style={{ width:"100%", height:230, objectFit:"cover", transition:"transform 0.5s" }}
                onMouseEnter={e=>e.target.style.transform="scale(1.05)"}
                onMouseLeave={e=>e.target.style.transform="scale(1)"} />
              <div style={{ position:"absolute", top:14, left:14, background:G, color:WHITE, padding:"4px 14px", fontSize:9, letterSpacing:3, fontWeight:600, textTransform:"uppercase" }}>{room.type}</div>
            </div>
            <div style={{ padding:"24px 24px 28px" }}>
              <h3 className="serif" style={{ fontSize:21, fontWeight:400, marginBottom:4 }}>{room.name}</h3>
              <p style={{ color:MUTED, fontSize:11, marginBottom:16, letterSpacing:0.5 }}>{room.size} · {room.beds} · {room.view} View</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:18 }}>
                {room.amenities.slice(0,3).map((a,i) => (
                  <span key={i} style={{ fontSize:10, padding:"4px 10px", border:`1px solid ${CREAM3}`, color:MUTED, letterSpacing:0.5 }}>{a}</span>
                ))}
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:`1px solid ${CREAM3}`, paddingTop:16 }}>
                <div><span className="serif" style={{ color:G, fontSize:26 }}>${room.price}</span><span style={{ color:MUTED, fontSize:11 }}>/night</span></div>
                <button className="btn-gold" style={{ padding:"9px 20px", fontSize:9 }} onClick={e=>{e.stopPropagation();setSelectedRoom(room);setFloatBook(true);}}>Book Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDining = () => (
    <div>
      <div style={{ position:"relative", height:420, overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80" alt="dining" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.3)" }} />
        <div style={{ position:"relative", textAlign:"center" }}>
          <div style={{ ...S.badge, justifyContent:"center", color:G3 }}><span style={{ ...S.goldLine, background:G3 }} />Culinary Arts<span style={{ ...S.goldLine, background:G3 }} /></div>
          <h1 className="serif" style={{ fontSize:56, fontWeight:300, marginTop:8, color:WHITE, letterSpacing:1 }}>Dining & Restaurant</h1>
        </div>
      </div>
      <div style={S.section}>
        <div style={S.grid2}>
          <div>
            <div style={{ ...S.badge, color:G }}><span style={S.goldLine} />Signature Restaurant<span style={S.goldLine} /></div>
            <h2 className="serif" style={{ fontSize:38, fontWeight:300, margin:"10px 0 18px" }}>The Celestial Table</h2>
            <GoldDivider />
            <p style={{ color:MUTED, lineHeight:2, margin:"18px 0 14px", fontWeight:300, fontSize:14 }}>Our three-Michelin-starred restaurant offers an unparalleled culinary journey. Chef Étienne Moreau curates seasonal menus celebrating local Alpine ingredients with French haute cuisine techniques.</p>
            <p style={{ color:MUTED, lineHeight:2, marginBottom:28, fontWeight:300, fontSize:14 }}>Dinner reservations are recommended at least 48 hours in advance. Breakfast and lunch available daily for all guests.</p>
            <button className="btn-gold">Reserve a Table</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {["https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80","https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80","https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80","https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&q=80"].map((url,i) => (
              <img key={i} src={url} alt="" style={{ width:"100%", height:155, objectFit:"cover" }} />
            ))}
          </div>
        </div>
        <div style={{ marginTop:72 }}>
          <SectionHeader badge="Chef's Table" title="Seasonal Signatures" />
          <div style={S.grid3}>
            {[
              { name:"Truffle-Dusted Risotto", origin:"Northern Italy", price:"$68", img:"https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80" },
              { name:"Alpine Venison Wellington", origin:"Mountain Harvest", price:"$95", img:"https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80" },
              { name:"Lobster Thermidor", origin:"Atlantic Coast", price:"$120", img:"https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=80" },
            ].map((dish,i) => (
              <div key={i} className="card-hover" style={S.card}>
                <img src={dish.img} alt={dish.name} style={{ width:"100%", height:190, objectFit:"cover" }} />
                <div style={{ padding:"18px 22px 22px" }}>
                  <h3 className="serif" style={{ fontSize:18, fontWeight:400, marginBottom:4 }}>{dish.name}</h3>
                  <p style={{ color:MUTED, fontSize:11, marginBottom:10, letterSpacing:0.5 }}>{dish.origin}</p>
                  <span className="serif" style={{ color:G, fontSize:22 }}>{dish.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSpa = () => (
    <div>
      <div style={{ position:"relative", height:420, overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&q=80" alt="spa" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.28)" }} />
        <div style={{ position:"relative", textAlign:"center" }}>
          <div style={{ ...S.badge, justifyContent:"center", color:G3 }}><span style={{ ...S.goldLine, background:G3 }} />Wellness & Beauty<span style={{ ...S.goldLine, background:G3 }} /></div>
          <h1 className="serif" style={{ fontSize:56, fontWeight:300, marginTop:8, color:WHITE }}>Spa & Wellness</h1>
        </div>
      </div>
      <div style={S.section}>
        <div style={S.grid2}>
          <div>
            <div style={{ ...S.badge, color:G }}><span style={S.goldLine} />The Aurora Spa<span style={S.goldLine} /></div>
            <h2 className="serif" style={{ fontSize:36, fontWeight:300, margin:"10px 0 16px" }}>Restore. Renew. Radiate.</h2>
            <GoldDivider />
            <p style={{ color:MUTED, lineHeight:2, margin:"18px 0 18px", fontWeight:300, fontSize:14 }}>Spanning 3,200 square metres, The Aurora Spa is a sanctuary where ancient healing traditions meet contemporary wellness science. Our 14 treatment rooms, mineral pools, and thermal circuit create a complete journey of restoration.</p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:20 }}>
              {["14 Treatment Rooms","Thermal Circuit","Himalayan Salt Room","Meditation Garden"].map((f,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:5, height:5, background:G, transform:"rotate(45deg)", flexShrink:0 }} />
                  <span style={{ color:MUTED, fontSize:13, fontWeight:300 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1552693673-1bf958298935?w=600&q=80" alt="spa" style={{ width:"100%", height:340, objectFit:"cover" }} />
        </div>
        <div style={{ marginTop:72 }}>
          <SectionHeader badge="Treatments" title="Signature Rituals" />
          <div style={S.grid2}>
            {SPA_SERVICES.map((sv,i) => (
              <div key={i} className="card-hover" style={{ ...S.card, padding:"28px 30px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                  <h3 className="serif" style={{ fontSize:19, fontWeight:400 }}>{sv.name}</h3>
                  <span className="serif" style={{ color:G, fontSize:20, whiteSpace:"nowrap", marginLeft:12 }}>{sv.price}</span>
                </div>
                <p style={{ color:G, fontSize:10, letterSpacing:2, marginBottom:10 }}>{sv.duration.toUpperCase()}</p>
                <p style={{ color:MUTED, fontSize:13, lineHeight:1.8, fontWeight:300 }}>{sv.desc}</p>
                <button className="btn-outline-dark" style={{ marginTop:18, padding:"8px 22px", fontSize:9 }}>Book Treatment</button>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop:72, maxWidth:560, margin:"72px auto 0" }}>
          <SectionHeader badge="Appointments" title="Request a Treatment" />
          <div style={{ display:"grid", gap:14 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <input placeholder="First Name" />
              <input placeholder="Last Name" />
            </div>
            <input placeholder="Email Address" type="email" />
            <select><option>Select Treatment</option>{SPA_SERVICES.map(s=><option key={s.name}>{s.name}</option>)}</select>
            <input placeholder="Preferred Date" type="date" />
            <textarea placeholder="Special requests or preferences..." rows={3} style={{ resize:"vertical" }} />
            <button className="btn-gold" style={{ width:"100%" }}>Request Appointment</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEvents = () => (
    <div>
      <div style={{ position:"relative", height:420, overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&q=80" alt="events" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.3)" }} />
        <div style={{ position:"relative", textAlign:"center" }}>
          <div style={{ ...S.badge, justifyContent:"center", color:G3 }}><span style={{ ...S.goldLine, background:G3 }} />Celebrations<span style={{ ...S.goldLine, background:G3 }} /></div>
          <h1 className="serif" style={{ fontSize:56, fontWeight:300, marginTop:8, color:WHITE }}>Events & Weddings</h1>
        </div>
      </div>
      <div style={S.section}>
        <SectionHeader badge="Venues" title="Moments Made Eternal" subtitle="From intimate unions to grand corporate affairs, every event is orchestrated to perfection." />
        <div style={S.grid3}>
          {EVENTS.map((ev,i) => (
            <div key={i} className="card-hover" style={S.card}>
              <img src={ev.img} alt={ev.title} style={{ width:"100%", height:210, objectFit:"cover" }} />
              <div style={{ padding:"26px 22px 28px" }}>
                <div style={{ fontSize:26, marginBottom:10 }}>{ev.icon}</div>
                <h3 className="serif" style={{ fontSize:21, fontWeight:400, marginBottom:6 }}>{ev.title}</h3>
                <div style={{ width:24, height:1, background:G, margin:"8px 0 12px" }} />
                <p style={{ color:MUTED, fontSize:13, lineHeight:1.8, fontWeight:300, marginBottom:14 }}>{ev.desc}</p>
                <span style={{ fontSize:10, color:G, letterSpacing:2 }}>UP TO {ev.capacity.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop:72, maxWidth:560, margin:"72px auto 0" }}>
          <SectionHeader badge="Enquiry" title="Plan Your Event" />
          <div style={{ display:"grid", gap:14 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <input placeholder="Your Name" />
              <input placeholder="Email" type="email" />
            </div>
            <select><option>Type of Event</option><option>Wedding</option><option>Corporate</option><option>Private Gala</option><option>Other</option></select>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <input placeholder="Preferred Date" type="date" />
              <input placeholder="Guest Count" type="number" />
            </div>
            <textarea placeholder="Tell us about your vision..." rows={4} style={{ resize:"vertical" }} />
            <button className="btn-gold" style={{ width:"100%" }}>Submit Enquiry</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderGallery = () => (
    <div style={S.section}>
      <SectionHeader badge="Visual Journey" title="The Gallery" subtitle="A curated glimpse into the Aurora Crest experience." />
      <div style={{ display:"flex", justifyContent:"center", gap:10, marginBottom:40, flexWrap:"wrap" }}>
        {["all","hotel","rooms","dining","spa","events"].map(cat => (
          <button key={cat} onClick={()=>setGalleryFilter(cat)} style={{ padding:"8px 22px", border:`1px solid ${cat===galleryFilter?G:CREAM3}`, background: cat===galleryFilter?G:WHITE, color: cat===galleryFilter?WHITE:MUTED, fontFamily:"'Montserrat',sans-serif", fontSize:9, letterSpacing:2.5, textTransform:"uppercase", cursor:"pointer", transition:"all 0.3s", fontWeight:500 }}>
            {cat==="all"?"All":cat.charAt(0).toUpperCase()+cat.slice(1)}
          </button>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
        {filteredGallery.map((img,i) => (
          <div key={i} style={{ gridColumn:img.span===2?"span 2":"span 1", overflow:"hidden", cursor:"pointer", aspectRatio:"16/10" }}
            onClick={()=>setLightbox(img.url)}>
            <img src={img.url} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.6s" }}
              onMouseEnter={e=>e.target.style.transform="scale(1.05)"}
              onMouseLeave={e=>e.target.style.transform="scale(1)"} />
          </div>
        ))}
      </div>
    </div>
  );

  const renderContact = () => (
    <div style={S.section}>
      <SectionHeader badge="Get In Touch" title="Contact Us" subtitle="Our concierge team is available around the clock to assist with your every need." />
      <div style={S.grid2}>
        <div>
          <div style={{ display:"grid", gap:22, marginBottom:40 }}>
            {[
              { icon:"📍", title:"Address", info:"Aurora Crest, Mountain Ridge, Alpine Valley, AV 40012" },
              { icon:"📞", title:"Telephone", info:"+1 800 AURORA (287-672)" },
              { icon:"✉️", title:"Email", info:"concierge@auroracrest.com" },
              { icon:"💬", title:"WhatsApp", info:"+1 800 287 6720" },
            ].map((c,i) => (
              <div key={i} style={{ display:"flex", gap:18, alignItems:"flex-start", paddingBottom:22, borderBottom:`1px solid ${CREAM3}` }}>
                <div style={{ width:44, height:44, border:`1px solid ${G}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontWeight:600, fontSize:11, letterSpacing:2, textTransform:"uppercase", marginBottom:4, color:G }}>{c.title}</div>
                  <div style={{ color:MUTED, fontSize:14, fontWeight:300 }}>{c.info}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background:CREAM2, padding:28, borderLeft:`2px solid ${G}` }}>
            <h3 className="serif" style={{ fontSize:20, fontWeight:400, marginBottom:18 }}>Frequently Asked Questions</h3>
            {[
              { q:"What is the check-in time?", a:"Check-in from 3:00 PM. Early check-in available on request." },
              { q:"Is airport transfer available?", a:"Yes, we offer private helicopter and limousine transfers." },
              { q:"Do you welcome pets?", a:"We welcome pets in select villa categories. Please contact us." },
            ].map((faq,i) => (
              <div key={i} style={{ borderBottom:`1px solid ${CREAM3}`, paddingBottom:14, marginBottom:14 }}>
                <div style={{ fontWeight:500, fontSize:13, marginBottom:4 }}>{faq.q}</div>
                <div style={{ color:MUTED, fontSize:13, fontWeight:300 }}>{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display:"grid", gap:14, alignContent:"start" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <input placeholder="First Name" />
            <input placeholder="Last Name" />
          </div>
          <input placeholder="Email Address" type="email" />
          <input placeholder="Phone Number" type="tel" />
          <select><option>Subject of Enquiry</option><option>Room Reservation</option><option>Spa Booking</option><option>Event Planning</option><option>General Enquiry</option></select>
          <textarea placeholder="Your message..." rows={6} style={{ resize:"vertical" }} />
          <button className="btn-gold" style={{ width:"100%", padding:"15px", letterSpacing:3, fontSize:10 }}>Send Message</button>
        </div>
      </div>
    </div>
  );

  const pages = { Home:renderHome, Rooms:renderRooms, Dining:renderDining, Spa:renderSpa, Events:renderEvents, Gallery:renderGallery, Contact:renderContact };

  return (
    <>
      <style>{css}</style>
      <div style={S.app}>
        {/* Navbar */}
        <nav style={S.nav}>
          <div onClick={()=>setPage("Home")} style={{ cursor:"pointer" }}>
            <div className="serif" style={{ fontSize:20, fontWeight:400, color:DARK, letterSpacing:4, textTransform:"uppercase", lineHeight:1 }}>Aurora Crest</div>
            <div style={{ fontSize:8, letterSpacing:4, color:G, textTransform:"uppercase", fontWeight:500, marginTop:2 }}>Resort & Spa</div>
          </div>
          <div style={{ display:"flex", gap:32, alignItems:"center" }}>
            {NAV_ITEMS.map(item => (
              <button key={item} onClick={()=>setPage(item)} style={{ background:"none", border:"none", color: page===item?G:MUTED, fontFamily:"'Montserrat',sans-serif", fontSize:10, letterSpacing:2, textTransform:"uppercase", cursor:"pointer", fontWeight: page===item?600:400, transition:"color 0.3s", padding:0, borderBottom: page===item?`1px solid ${G}`:"1px solid transparent", paddingBottom:2 }}>
                {item}
              </button>
            ))}
            <button className="btn-gold" style={{ padding:"9px 22px", fontSize:9, letterSpacing:2 }} onClick={()=>setFloatBook(true)}>Book Now</button>
          </div>
        </nav>

        {/* Page */}
        <div className="fade-up" key={page}>
          {pages[page] ? pages[page]() : renderHome()}
        </div>

        {/* Footer */}
        <footer style={{ background:DARK, padding:"72px 48px 28px" }}>
          <div style={{ maxWidth:1120, margin:"0 auto" }}>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:56 }}>
              <div>
                <div className="serif" style={{ fontSize:22, color:WHITE, letterSpacing:4, marginBottom:4, textTransform:"uppercase" }}>Aurora Crest</div>
                <div style={{ fontSize:8, letterSpacing:4, color:G, textTransform:"uppercase", marginBottom:18 }}>Resort & Spa</div>
                <p style={{ color:"rgba(253,250,244,0.45)", fontSize:13, lineHeight:1.9, marginBottom:22, fontWeight:300 }}>A sanctuary of timeless elegance nestled among ancient peaks. Experience luxury redefined.</p>
                <div style={{ display:"flex", gap:10 }}>
                  {["IG","FB","TW","LN"].map(s => (
                    <div key={s} style={{ width:34, height:34, border:`1px solid rgba(184,151,46,0.4)`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:G, fontSize:10, letterSpacing:0.5, transition:"all 0.3s" }}
                      onMouseEnter={e=>{ e.currentTarget.style.background=G; e.currentTarget.style.color=WHITE; }}
                      onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.color=G; }}>
                      {s}
                    </div>
                  ))}
                </div>
              </div>
              {[
                { title:"Explore", links:["Home","Rooms","Dining","Spa","Events","Gallery"] },
                { title:"Services", links:["Concierge","Airport Transfer","Wedding Planning","Corporate Events","Spa Packages"] },
                { title:"Support", links:["Contact Us","FAQ","Privacy Policy","Terms of Service","Accessibility"] },
              ].map((col,i) => (
                <div key={i}>
                  <div style={{ color:G, fontSize:9, letterSpacing:3, textTransform:"uppercase", marginBottom:20, fontWeight:600 }}>{col.title}</div>
                  {col.links.map(l => (
                    <div key={l} onClick={()=>NAV_ITEMS.includes(l)&&setPage(l)} style={{ color:"rgba(253,250,244,0.45)", fontSize:12, marginBottom:12, cursor:"pointer", transition:"color 0.3s", fontWeight:300 }}
                      onMouseEnter={e=>e.target.style.color=G}
                      onMouseLeave={e=>e.target.style.color="rgba(253,250,244,0.45)"}>
                      {l}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ borderTop:`1px solid rgba(184,151,46,0.15)`, paddingTop:22, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <p style={{ color:"rgba(253,250,244,0.3)", fontSize:11 }}>© 2025 Aurora Crest Resort & Spa. All rights reserved.</p>
              <p style={{ color:"rgba(253,250,244,0.3)", fontSize:11 }}>Crafted with elegance.</p>
            </div>
          </div>
        </footer>

        {/* AI Concierge */}
        <div style={{ position:"fixed", bottom:88, right:24, zIndex:300 }}>
          {chatOpen && (
            <div style={{ width:330, background:WHITE, border:`1px solid ${CREAM3}`, boxShadow:"0 20px 60px rgba(28,6,8,0.15)", marginBottom:10 }}>
              <div style={{ background:DARK, padding:"16px 18px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontWeight:500, fontSize:13, color:WHITE, letterSpacing:0.5 }}>Aurora Concierge</div>
                  <div style={{ color:G, fontSize:10, letterSpacing:1.5, marginTop:2 }}>● AVAILABLE 24/7</div>
                </div>
                <button onClick={()=>setChatOpen(false)} style={{ background:"none", border:"none", color:"rgba(253,250,244,0.5)", fontSize:20, cursor:"pointer" }}>×</button>
              </div>
              <div style={{ height:270, overflowY:"auto", padding:"14px 16px", display:"flex", flexDirection:"column", gap:10, background:CREAM }}>
                {chatMessages.map((m,i) => (
                  <div key={i} style={{ alignSelf:m.role==="user"?"flex-end":"flex-start", maxWidth:"88%", background:m.role==="user"?G:WHITE, border:`1px solid ${m.role==="user"?"transparent":CREAM3}`, padding:"10px 14px", fontSize:13, lineHeight:1.65, color:m.role==="user"?WHITE:DARK, fontWeight:300 }}>
                    {m.text}
                  </div>
                ))}
                {chatLoading && <div style={{ alignSelf:"flex-start", color:MUTED, fontSize:12, fontStyle:"italic" }}>Aurora is composing a reply...</div>}
                <div ref={chatEndRef} />
              </div>
              <div style={{ borderTop:`1px solid ${CREAM3}`, padding:"10px 12px", display:"flex", gap:8, background:WHITE }}>
                <input value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendChat()} placeholder="Ask Aurora anything..." style={{ flex:1, fontSize:12, padding:"9px 12px", border:`1px solid ${CREAM3}` }} />
                <button onClick={sendChat} className="btn-gold" style={{ padding:"9px 16px", fontSize:12, flexShrink:0 }}>→</button>
              </div>
            </div>
          )}
          <div style={{ display:"flex", justifyContent:"flex-end" }}>
            <button onClick={()=>setChatOpen(o=>!o)} style={{ background:G, border:"none", width:52, height:52, cursor:"pointer", fontSize:20, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 6px 24px rgba(184,151,46,0.45)", transition:"all 0.3s" }}
              onMouseEnter={e=>e.currentTarget.style.background=G2}
              onMouseLeave={e=>e.currentTarget.style.background=G}>
              💬
            </button>
          </div>
        </div>

        {/* Booking Modal */}
        {floatBook && (
          <div style={S.modal} onClick={()=>setFloatBook(false)}>
            <div style={{ background:WHITE, border:`1px solid ${CREAM3}`, padding:"48px", maxWidth:520, width:"100%", maxHeight:"92vh", overflowY:"auto" }} onClick={e=>e.stopPropagation()}>
              <div style={{ textAlign:"center", marginBottom:32 }}>
                <div style={{ ...S.badge, justifyContent:"center", color:G, marginBottom:6 }}><span style={S.goldLine} />Reservations<span style={S.goldLine} /></div>
                <h2 className="serif" style={{ fontSize:32, fontWeight:300 }}>Book Your Stay</h2>
                <GoldDivider />
              </div>
              <button onClick={()=>setFloatBook(false)} style={{ position:"absolute", top:18, right:22, background:"none", border:"none", color:MUTED, fontSize:22, cursor:"pointer" }}>×</button>
              <div style={{ display:"grid", gap:16 }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                  <div><label style={{ display:"block", color:G, fontSize:9, letterSpacing:2.5, textTransform:"uppercase", marginBottom:7, fontWeight:600 }}>Check In</label><input type="date" value={bookingForm.checkin} onChange={e=>setBookingForm(f=>({...f,checkin:e.target.value}))} /></div>
                  <div><label style={{ display:"block", color:G, fontSize:9, letterSpacing:2.5, textTransform:"uppercase", marginBottom:7, fontWeight:600 }}>Check Out</label><input type="date" value={bookingForm.checkout} onChange={e=>setBookingForm(f=>({...f,checkout:e.target.value}))} /></div>
                </div>
                <div><label style={{ display:"block", color:G, fontSize:9, letterSpacing:2.5, textTransform:"uppercase", marginBottom:7, fontWeight:600 }}>Guests</label>
                  <select value={bookingForm.guests} onChange={e=>setBookingForm(f=>({...f,guests:e.target.value}))}>
                    {[1,2,3,4,5,6].map(n=><option key={n}>{n} Guest{n>1?"s":""}</option>)}
                  </select>
                </div>
                <div><label style={{ display:"block", color:G, fontSize:9, letterSpacing:2.5, textTransform:"uppercase", marginBottom:7, fontWeight:600 }}>Room Type</label>
                  <select value={bookingForm.room} onChange={e=>setBookingForm(f=>({...f,room:e.target.value}))}>
                    {ROOMS.map(r=><option key={r.id}>{r.name} — ${r.price}/night</option>)}
                  </select>
                </div>
                <button className="btn-gold" style={{ width:"100%", padding:"16px", fontSize:10, letterSpacing:3, marginTop:8 }}>Check Availability</button>
                <p style={{ textAlign:"center", color:MUTED, fontSize:11, fontWeight:300 }}>Best rate guaranteed. No booking fees.</p>
              </div>
            </div>
          </div>
        )}

        {/* Room Detail Modal */}
        {selectedRoom && (
          <div style={S.modal} onClick={()=>setSelectedRoom(null)}>
            <div style={{ background:WHITE, border:`1px solid ${CREAM3}`, maxWidth:660, width:"100%", maxHeight:"92vh", overflowY:"auto" }} onClick={e=>e.stopPropagation()}>
              <img src={selectedRoom.img} alt={selectedRoom.name} style={{ width:"100%", height:290, objectFit:"cover" }} />
              <div style={{ padding:"36px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                  <div>
                    <div style={{ ...S.badge, color:G, marginBottom:4 }}>{selectedRoom.type.toUpperCase()}</div>
                    <h2 className="serif" style={{ fontSize:28, fontWeight:400 }}>{selectedRoom.name}</h2>
                  </div>
                  <button onClick={()=>setSelectedRoom(null)} style={{ background:"none", border:"none", color:MUTED, fontSize:22, cursor:"pointer", marginTop:4 }}>×</button>
                </div>
                <GoldDivider />
                <div style={{ display:"flex", gap:32, margin:"20px 0 22px" }}>
                  {[["Size",selectedRoom.size],["Bed",selectedRoom.beds],["View",selectedRoom.view]].map(([k,v]) => (
                    <div key={k}><div style={{ color:G, fontSize:9, letterSpacing:2, textTransform:"uppercase", fontWeight:600 }}>{k}</div><div style={{ fontSize:14, marginTop:4, color:DARK }}>{v}</div></div>
                  ))}
                </div>
                <div style={{ marginBottom:26 }}>
                  <div style={{ color:G, fontSize:9, letterSpacing:2.5, textTransform:"uppercase", fontWeight:600, marginBottom:12 }}>Included Amenities</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                    {selectedRoom.amenities.map((a,i) => (
                      <span key={i} style={{ fontSize:11, padding:"5px 14px", border:`1px solid ${CREAM3}`, color:MUTED, fontWeight:300 }}>✓ {a}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:`1px solid ${CREAM3}`, paddingTop:20 }}>
                  <div><span className="serif" style={{ color:G, fontSize:32, fontWeight:400 }}>${selectedRoom.price}</span><span style={{ color:MUTED, fontSize:13 }}> per night</span></div>
                  <button className="btn-gold" onClick={()=>{setSelectedRoom(null);setFloatBook(true);}}>Reserve This Room</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lightbox */}
        {lightbox && (
          <div style={S.modal} onClick={()=>setLightbox(null)}>
            <div style={{ maxWidth:960, width:"100%", position:"relative" }}>
              <img src={lightbox} alt="" style={{ width:"100%", maxHeight:"82vh", objectFit:"contain" }} />
              <button onClick={()=>setLightbox(null)} style={{ position:"absolute", top:-44, right:0, background:"none", border:"none", color:WHITE, fontSize:30, cursor:"pointer" }}>×</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
