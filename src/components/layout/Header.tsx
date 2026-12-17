"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";
import { useShop } from "@/stores/shop";

const nav = [["Home","/"],["Furniture","/furniture"],["Electronics","/electronics"],["Brands","/shop/brands"],["Deals","/deals"],["Journal","/journal"],["Track Order","/track-order"],["Contact","/contact"]];
export default function Header() {
  const [menu,setMenu]=useState(false), [q,setQ]=useState(""); const router=useRouter(), path=usePathname();
  const cart=useShop(s=>s.cart), wishlist=useShop(s=>s.wishlist);
  const search=(e:React.FormEvent)=>{e.preventDefault(); if(q.trim()) router.push(`/shop?q=${encodeURIComponent(q)}`)};
  return <>
    <div className="bg-forest px-4 py-2 text-center text-[11px] font-semibold tracking-wide text-white">Discover premium furniture & electronics <span className="mx-2 text-white/30">|</span> Nationwide delivery available</div>
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#fbfaf7]/95 backdrop-blur-xl">
      <div className="container-main flex h-[74px] items-center gap-4 lg:h-[86px]">
        <button aria-label="Open menu" className="lg:hidden" onClick={()=>setMenu(true)}><Menu/></button>
        <Link href="/" className="mr-auto leading-none"><span className="block font-serif text-[22px] font-bold tracking-[-.04em]">Smooth</span><span className="block text-[8px] font-bold uppercase tracking-[.3em] text-gold">Innovation</span></Link>
        <form onSubmit={search} className="hidden max-w-xl flex-1 items-center rounded-full border border-black/10 bg-white p-1 md:flex"><Search className="ml-3 size-4 text-black/35"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search furniture, TVs, brands..." className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"/><button className="rounded-full bg-forest px-5 py-2 text-xs font-bold text-white">Search</button></form>
        <div className="flex items-center gap-1 sm:gap-3">
          <Link href="/account" aria-label="Account" className="rounded-full p-2 hover:bg-black/5"><UserRound className="size-5"/></Link>
          <Link href="/wishlist" aria-label="Wishlist" className="relative rounded-full p-2 hover:bg-black/5"><Heart className="size-5"/>{wishlist.length>0&&<b className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-gold text-[9px] text-white">{wishlist.length}</b>}</Link>
          <Link href="/cart" aria-label="Cart" className="relative rounded-full p-2 hover:bg-black/5"><ShoppingBag className="size-5"/>{cart.length>0&&<b className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-forest text-[9px] text-white">{cart.reduce((a,b)=>a+b.quantity,0)}</b>}</Link>
        </div>
      </div>
      <nav className="hidden border-t border-black/5 lg:block"><div className="container-main flex h-12 items-center justify-center gap-9">{nav.map(([n,h])=><Link key={h} className={`text-xs font-bold transition hover:text-gold ${path===h?"text-gold":""}`} href={h}>{n}</Link>)}</div></nav>
    </header>
    {menu&&<div className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm" onClick={()=>setMenu(false)}><div className="h-full w-[86%] max-w-sm bg-cream p-6" onClick={e=>e.stopPropagation()}><div className="mb-9 flex items-center justify-between"><span className="font-serif text-2xl font-bold">Smooth Innovation</span><button onClick={()=>setMenu(false)}><X/></button></div><form onSubmit={search} className="mb-6 flex rounded-full border bg-white p-3"><Search className="size-5"/><input value={q} onChange={e=>setQ(e.target.value)} className="min-w-0 flex-1 bg-transparent px-2 outline-none" placeholder="Search products"/></form><div className="divide-y divide-black/10">{nav.map(([n,h])=><Link onClick={()=>setMenu(false)} className="block py-4 font-serif text-2xl" key={h} href={h}>{n}</Link>)}</div></div></div>}
  </>;
}

