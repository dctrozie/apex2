import Link from "next/link";
import { redirect } from "next/navigation";
import { getCustomerSession } from "../../lib/security";
import { supabaseAdmin } from "../../lib/supabase-admin";
import { logoutCustomer } from "./actions";

const peso=n=>new Intl.NumberFormat("en-PH",{style:"currency",currency:"PHP"}).format(n/100);

export default async function Account(){
  const customer=await getCustomerSession();if(!customer)redirect("/login");
  const db=supabaseAdmin();
  const {data:orders}=await db.from("orders").select("*").eq("customer_id",customer.id).order("created_at",{ascending:false});
  return <main className="mx-auto min-h-screen max-w-5xl px-5 py-10">
    <header className="flex flex-wrap items-center justify-between gap-4"><Link href="/" className="font-display text-2xl font-bold tracking-widest">APEX <span className="text-blue-500">VAULT.</span></Link><form action={logoutCustomer}><button className="btn btn-muted">Log out</button></form></header>
    <section className="panel mt-10 p-7"><p className="text-xs font-bold tracking-widest text-blue-400">CUSTOMER ACCOUNT</p><h1 className="font-display mt-2 text-3xl font-bold">Welcome back.</h1><p className="mt-3 text-sm text-slate-400">Signed in as <strong className="text-white">{customer.username}</strong></p></section>
    <section className="mt-8"><h2 className="font-display text-2xl font-bold">Your orders</h2><div className="mt-4 space-y-3">{(orders||[]).length===0?<div className="panel p-8 text-center text-sm text-slate-400">No orders yet. <Link href="/" className="text-blue-400">Explore products.</Link></div>:(orders||[]).map(o=><article key={o.id} className="panel p-5"><div className="flex flex-wrap justify-between gap-3"><div><p className="font-semibold">Order {o.id.slice(0,8).toUpperCase()}</p><p className="mt-1 text-xs text-slate-400">{new Date(o.created_at).toLocaleString()}</p></div><div className="text-right"><p className="font-bold text-blue-400">{peso(o.total_cents)}</p><p className="mt-1 text-xs capitalize text-slate-400">{o.status}</p></div></div><div className="mt-3 text-xs text-slate-400">{(o.items||[]).map(i=>`${i.name} × ${i.quantity}`).join(" · ")}</div></article>)}</div></section>
  </main>;
}
