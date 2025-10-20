
import React, { useMemo, useState } from "react";
import emailjs from "@emailjs/browser";

const PHONE_DISPLAY = "04 1493 4879";
const PHONE_TEL = "0414934879";

const EMAILJS = {
  SERVICE_ID: "service_2nblxpd",
  TEMPLATE_ID: "template_z8iaqab",
  PUBLIC_KEY: "yG9k01tKsSvnyUUwt",
  TO_EMAIL: "mola_d@hotmail.com",
  FROM_NAME: "Bayside Mobile Car Detailing",
};

const SIZES = [
  { id: "sedan", label: "Hatches & Sedans" },
  { id: "small-suv-wagon", label: "Small SUV / Wagon" },
  { id: "large-suv-4wd", label: "Large SUV / 4WD / 7-Seater" },
];

const SERVICES = [
  { id: "mini", name: "Mini Detail", prices: { sedan: 99, "small-suv-wagon": 119, "large-suv-4wd": 139 } },
  { id: "interior", name: "Interior Detail", prices: { sedan: 149, "small-suv-wagon": 219, "large-suv-4wd": 259 }, oldPrice: 218 },
  { id: "premium", name: "Premium Detail", prices: { sedan: 249, "small-suv-wagon": 329, "large-suv-4wd": 379 }, oldPrice: 447 },
  { id: "presale", name: "Pre‑Sale Detail", prices: { sedan: 559, "small-suv-wagon": 499, "large-suv-4wd": 559 } },
];

function Header({ onBook }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e1e7ef] bg-[#0f172a] text-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="font-semibold">Bayside Mobile Car Detailing</div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#gallery" className="hover:underline">Gallery</a>
          <a href="#areas" className="hover:underline">Service Areas</a>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href={`tel:${PHONE_TEL}`} className="px-3 py-2 rounded-xl border border-white/30">{PHONE_DISPLAY}</a>
          <a href="#booking" onClick={(e)=>{e.preventDefault(); onBook?.();}} className="px-4 py-2 rounded-2xl bg-sky-700 hover:bg-sky-800">Book Now</a>
        </div>
      </div>
    </header>
  );
}

function Hero({ onBook }) {
  return (
    <section className="relative min-h-[50vh] md:min-h-[60vh] bg-[url('https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=2100&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-40 text-white">
        <h1 className="text-3xl md:text-5xl font-semibold leading-tight max-w-2xl">
          Premium Mobile Car Detailing in Melbourne’s East
        </h1>
        <div className="mt-3 text-white/90 text-sm">{PHONE_DISPLAY}</div>
        <div className="mt-6 inline-block">
          <span className="inline-block px-4 py-2 text-lg font-semibold bg-sky-700 rounded-full">
            No Rush Guarantee – We Take Our Time
          </span>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#booking" onClick={(e)=>{e.preventDefault(); onBook?.();}} className="px-5 py-2 rounded-2xl bg-sky-700 hover:bg-sky-800">Book a Detail</a>
          <a href="#services" className="px-5 py-2 rounded-2xl border border-white/70">View Services</a>
          <a href={`tel:${PHONE_TEL}`} className="px-5 py-2 rounded-2xl bg-white text-black">Call Now</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">Services</h2>
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
        {SERVICES.map((s)=>(
          <div key={s.id} className="rounded-2xl border p-5 bg-white">
            <div className="text-lg font-semibold">{s.name}</div>
            <div className="text-sm text-slate-700 mt-2 space-y-1">
              <div>Hatches & Sedans: <b>${s.prices.sedan}</b></div>
              <div>Small SUV / Wagon: <b>${s.prices["small-suv-wagon"]}</b></div>
              <div>Large SUV / 4WD: <b>${s.prices["large-suv-4wd"]}</b></div>
            </div>
            <a href="#booking" onClick={(e)=>{e.preventDefault(); document.getElementById("booking")?.scrollIntoView({behavior:"smooth"})}} className="mt-4 inline-block px-4 py-2 rounded-xl bg-sky-700 text-white">Book Now</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const IMAGES = ["/gallery1.jpg","/gallery2.jpg","/gallery3.jpg","/gallery4.jpg","/gallery5.jpg","/gallery6.jpg"];
  return (
    <section id="gallery" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold">Gallery</h2>
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {IMAGES.map((src,i)=>(
          <img key={i} src={src} alt={`Detail ${i+1}`} className="rounded-2xl w-full h-72 object-cover bg-[#e2e8f0]" loading="lazy" />
        ))}
      </div>
    </section>
  );
}

function Areas() {
  const suburbs = ["Beaumaris","Box Hill","Malvern","Caulfield","Camberwell","Hawthorn","Kew","Balwyn","Glen Iris","Mount Waverley","Glen Waverley","Wheelers Hill","Ashburton","Chadstone","Burwood","Templestowe","Doncaster","Donvale","Brighton","Sandringham"];
  return (
    <section id="areas" className="bg-[#f5f7fa] border-y border-[#e1e7ef]">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold">Service Areas</h2>
        <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {suburbs.map(s=>(<span key={s} className="text-sm border rounded-xl px-3 py-2 bg-[#f8fafc]">{s}</span>))}
        </div>
      </div>
    </section>
  );
}

function useBookingForm() {
  const [data,setData] = useState({ name:"", phone:"", suburb:"", address:"", service:SERVICES[1].id, size:SIZES[0].id, date:"", time:"", notes:"" });
  const [errors,setErrors] = useState({});
  const [submitted,setSubmitted] = useState(false);
  const [sending,setSending] = useState(false);
  const [sendError,setSendError] = useState("");

  const price = useMemo(()=>{
    const svc = SERVICES.find(s=>s.id===data.service) || SERVICES[0];
    return svc.prices[data.size];
  },[data.service,data.size]);

  const isValidMobile = (value) => /^04\\d{8}$/.test((value||"").replace(/\\D/g,""));

  function validate(){
    const e={};
    if(!data.name.trim()) e.name="Name is required";
    if(!isValidMobile(data.phone)) e.phone="AU mobile (e.g. 04XXXXXXXX)";
    if(!data.suburb.trim()) e.suburb="Suburb required";
    if(!data.address.trim()) e.address="Street address required";
    if(!data.date) e.date="Select a date";
    if(!data.time) e.time="Select a time";
    setErrors(e);
    return Object.keys(e).length===0;
  }

  async function submit(){
    setSendError("");
    if(!validate()) return;
    const svc = SERVICES.find(s=>s.id===data.service) || SERVICES[0];
    const subject = `New Booking – ${svc.name} – ${data.date} ${data.time}`;
    const params = {
      to_email: EMAILJS.TO_EMAIL,
      subject,
      from_name: EMAILJS.FROM_NAME,
      customer_name: data.name,
      customer_phone: data.phone,
      suburb: data.suburb,
      address: data.address,
      service_name: svc.name,
      vehicle_size: (SIZES.find(x=>x.id===data.size)||{}).label || data.size,
      price: `$${price} AUD`,
      preferred_date: data.date,
      preferred_time: data.time,
      notes: data.notes || "(none)",
      created_at: new Date().toLocaleString(),
    };
        setSending(true);
    try {
      await emailjs.send(EMAILJS.SERVICE_ID, EMAILJS.TEMPLATE_ID, params, { publicKey: EMAILJS.PUBLIC_KEY });
      setSubmitted(true);
    } catch(e) {
      setSendError("Sorry, the email couldn’t be sent. Please try again.");
    } finally {
      setSending(false);
    }

  }
  return { data,setData,errors,price,submit,submitted,sending,sendError };
}

function Field({label,children,error}){
  return (<div><label className="text-sm">{label}</label>{children}{error&&<div className="text-xs text-red-600 mt-1">{error}</div>}</div>);
}
function BookingForm(){
  const { data,setData,errors,price,submit,submitted,sending,sendError } = useBookingForm();
  if(submitted){
    return (<div className="rounded-2xl border p-6 bg-[#f8fafc] text-center">
      <h3 className="text-xl font-semibold">Thanks! Your request has been emailed.</h3>
      <p className="text-[#4c5563] mt-2">We’ll confirm your booking by phone shortly.</p>
      <div className="mt-3 text-sm">Estimated total: <b>${price} AUD</b></div>
    </div>);
  }
  return (
    <div className="rounded-2xl border p-6 bg-[#f8fafc]">
      <h3 className="text-lg font-semibold">Book a Mobile Detail</h3>
      <p className="text-[#4c5563] text-sm mt-1">No payment required now.</p>
      <div className="grid md:grid-cols-2 gap-4 mt-5">
        <Field label="Name" error={errors.name}><input className="w-full border rounded-md px-3 py-2" value={data.name} onChange={e=>setData(v=>({...v,name:e.target.value}))} /></Field>
        <Field label="Mobile" error={errors.phone}><input className="w-full border rounded-md px-3 py-2" value={data.phone} onChange={e=>setData(v=>({...v,phone:e.target.value}))} placeholder="e.g. 0412 345 678" /></Field>
        <Field label="Suburb" error={errors.suburb}><input className="w-full border rounded-md px-3 py-2" value={data.suburb} onChange={e=>setData(v=>({...v,suburb:e.target.value}))} /></Field>
        <Field label="Address" error={errors.address}><input className="w-full border rounded-md px-3 py-2" value={data.address} onChange={e=>setData(v=>({...v,address:e.target.value}))} /></Field>
        <Field label="Service">
          <select className="w-full border rounded-md px-3 py-2" value={data.service} onChange={e=>setData(v=>({...v,service:e.target.value}))}>
            {SERVICES.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </Field>
        <Field label="Vehicle Size">
          <select className="w-full border rounded-md px-3 py-2" value={data.size} onChange={e=>setData(v=>({...v,size:e.target.value}))}>
            {SIZES.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </Field>
        <Field label="Preferred Date" error={errors.date}><input type="date" className="w-full border rounded-md px-3 py-2" value={data.date} onChange={e=>setData(v=>({...v,date:e.target.value}))} /></Field>
        <Field label="Preferred Time" error={errors.time}><input type="time" className="w-full border rounded-md px-3 py-2" value={data.time} onChange={e=>setData(v=>({...v,time:e.target.value}))} /></Field>
        <div className="md:col-span-2"><label className="text-sm">Notes (optional)</label><textarea className="w-full border rounded-md px-3 py-2 min-h-[90px]" value={data.notes} onChange={e=>setData(v=>({...v,notes:e.target.value}))} /></div>
      </div>
      {sendError && <div className="mt-3 text-sm text-red-600">{sendError}</div>}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm">Estimated total: <b>${price} AUD</b></div>
        <button onClick={submit} disabled={sending} className="rounded-2xl bg-sky-700 text-white px-4 py-2">{sending?"Sending...":"Request Booking"}</button>
      </div>
    </div>
  );
}

function Footer(){
  return (
    <footer className="bg-[#0f172a] text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        <div><div className="font-semibold">Bayside Mobile Car Detailing</div><p className="text-white/70 mt-2 text-sm">Premium mobile detailing across Melbourne’s East & South‑East.</p></div>
        <div><h4 className="font-semibold">Contact</h4><div className="mt-2 text-white/80 text-sm">Phone: {PHONE_DISPLAY}</div></div>
        <div><h4 className="font-semibold">Quick Links</h4><div className="mt-2 text-white/80 text-sm flex flex-col gap-1"><a href="#services" className="hover:underline">Services</a><a href="#gallery" className="hover:underline">Gallery</a><a href="#areas" className="hover:underline">Service Areas</a></div></div>
      </div>
      <div className="border-t border-white/10 text-white/60 text-xs py-4 text-center">© {new Date().getFullYear()} Bayside Mobile Car Detailing.</div>
    </footer>
  );
}

export default function App(){
  const scrollToBooking = () => setTimeout(()=>document.getElementById("booking")?.scrollIntoView({behavior:"smooth"}),50);
  return (
    <>
      <Header onBook={scrollToBooking} />
      <Hero onBook={scrollToBooking} />
      <Services />
      <Gallery />
      <Areas />
      <section id="booking" className="max-w-6xl mx-auto px-4 py-16"><BookingForm /></section>
      <Footer />
    </>
  );
}
