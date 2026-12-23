"use client";

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase, supabaseConfigured } from '@/lib/supabase';

type Product = { id: string; name: string; brand: string; series: string; scale: string; price_inr: number; status: string; description: string; image_url: string | null; };
const emptyForm = { name: '', brand: 'Hot Wheels', series: '', scale: '1:64', price_inr: '279', status: 'DM to confirm', description: '', image_url: '' };

export default function Admin() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [sessionEmail, setSessionEmail] = useState<string | null>(null); const [isGarageAdmin, setIsGarageAdmin] = useState(false); const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState(emptyForm); const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);

  async function loadProducts() {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setProducts((data || []) as Product[]);
      setMessage('');
    }
  }

  async function verifyAdmin(userId: string) {
    if (!supabase) return false;
    const { data, error } = await supabase.from('admin_users').select('user_id').eq('user_id', userId).limit(1).maybeSingle();
    const allowed = !error && !!data;
    setIsGarageAdmin(allowed);
    if (allowed) await loadProducts();
    else { setProducts([]); setMessage('This account is not authorised for the Top Tiny Garage admin dashboard.'); await supabase.auth.signOut(); }
    return allowed;
  }

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      const session = data.session;
      setSessionEmail(session?.user.email ?? null);
      if (session) await verifyAdmin(session.user.id);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionEmail(session?.user.email ?? null);
      if (!session) { setIsGarageAdmin(false); setProducts([]); }
      else if (active) setTimeout(() => { if (active) verifyAdmin(session.user.id); }, 0);
    });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, []);

  async function signIn(e: FormEvent) { e.preventDefault(); if (!supabase) return; setBusy(true); setMessage(''); const { data, error } = await supabase.auth.signInWithPassword({ email, password }); if (error) setMessage(error.message); else if (data.user) await verifyAdmin(data.user.id); setBusy(false); }
  async function signOut() { if (!supabase) return; await supabase.auth.signOut(); setProducts([]); setIsGarageAdmin(false); setMessage('Signed out.'); }
  async function saveProduct(e: FormEvent) {
    e.preventDefault(); if (!supabase) return; setBusy(true); setMessage('');
    const payload = { name: form.name.trim(), brand: form.brand.trim(), series: form.series.trim(), scale: form.scale.trim(), price_inr: Number(form.price_inr), status: form.status, description: form.description.trim(), image_url: form.image_url.trim() || null };
    const result = editing ? await supabase.from('products').update(payload).eq('id', editing) : await supabase.from('products').insert(payload);
    if (result.error) setMessage(result.error.message); else { setMessage(editing ? 'Product updated.' : 'Product added.'); setForm(emptyForm); setEditing(null); await loadProducts(); }
    setBusy(false);
  }
  function editProduct(p: Product) { setEditing(p.id); setForm({ name:p.name, brand:p.brand, series:p.series || '', scale:p.scale || '', price_inr:String(p.price_inr), status:p.status, description:p.description || '', image_url:p.image_url || '' }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  async function deleteProduct(id: string) { if (!supabase || !window.confirm('Delete this product?')) return; const { error } = await supabase.from('products').delete().eq('id', id); setMessage(error ? error.message : 'Product deleted.'); if (!error) loadProducts(); }
  async function uploadImage(file?: File) { if (!supabase || !file) return; if (!file.type.startsWith('image/')) { setMessage('Please choose an image file.'); return; } setBusy(true); const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '-')}`; const { error } = await supabase.storage.from('product-images').upload(path, file, { upsert: true }); if (error) setMessage(error.message); else { const { data } = supabase.storage.from('product-images').getPublicUrl(path); setForm(f => ({ ...f, image_url: data.publicUrl })); setMessage('Image uploaded. Save the product to publish it.'); } setBusy(false); }

  if (!supabaseConfigured) return <main className="min-h-screen grid place-items-center p-6"><div className="card p-7 max-w-xl"><p className="eyebrow">Setup required</p><h1 className="text-3xl font-black mt-2">CONNECT YOUR GARAGE</h1><p className="muted mt-4">The dashboard code is ready, but it cannot connect until a Supabase project is configured.</p><ol className="list-decimal pl-5 space-y-2 text-sm mt-5"><li>Create a Supabase project.</li><li>Run <code>supabase/schema.sql</code> in its SQL Editor.</li><li>Add the project URL and anon key to <code>.env.local</code> and your Vercel environment variables.</li><li>Create the admin login in Supabase Authentication, then add that user's UUID to <code>admin_users</code> using the SQL instructions in the README.</li></ol><Link href="/" className="text-sm underline inline-block mt-6">← Back to website</Link></div></main>;

  return <main className="min-h-screen p-5 md:p-10"><div className="max-w-5xl mx-auto"><div className="flex justify-between items-center gap-4"><div><p className="eyebrow">Private management</p><h1 className="text-3xl md:text-4xl font-black mt-2">GARAGE ADMIN</h1><p className="muted text-sm mt-2">Manage the public product catalogue.</p></div><Link href="/" className="text-sm underline">View website</Link></div>
  {!sessionEmail || !isGarageAdmin ? <form onSubmit={signIn} className="card p-6 max-w-md mt-8 space-y-4"><h2 className="text-xl font-bold">Admin sign in</h2><p className="muted text-sm">Private access for authorised garage administrators only.</p><label className="block text-sm">Email<input className="input mt-2" type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label><label className="block text-sm">Password<input className="input mt-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label><button className="btn w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form> : <><div className="flex items-center justify-between mt-8"><p className="text-sm text-zinc-400">Signed in as {sessionEmail}</p><button className="btn outline text-sm" onClick={signOut}>Sign out</button></div><form onSubmit={saveProduct} className="card p-6 mt-5 grid sm:grid-cols-2 gap-4"><div className="sm:col-span-2 flex items-center justify-between"><h2 className="text-xl font-bold">{editing ? 'Edit product' : 'Add a product'}</h2>{editing && <button type="button" className="text-sm underline" onClick={()=>{setEditing(null);setForm(emptyForm)}}>Cancel edit</button>}</div>
  {[['name','Product name'],['brand','Brand'],['series','Series / edition'],['scale','Scale'],['price_inr','Price (INR)']].map(([key,label])=><label key={key} className="block text-sm">{label}<input className="input mt-2" value={(form as any)[key]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} required={key==='name'||key==='brand'||key==='price_inr'} type={key==='price_inr'?'number':'text'} min={key==='price_inr'?0:undefined}/></label>)}
  <label className="block text-sm">Availability<select className="input mt-2" value={form.status} onChange={e=>setForm(f=>({...f,status:e.target.value}))}><option>DM to confirm</option><option>Available</option><option>Sold out</option><option>Coming soon</option></select></label>
  <label className="block text-sm sm:col-span-2">Description<textarea className="input mt-2 min-h-24" value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/></label>
  <label className="block text-sm sm:col-span-2">Product image URL<input className="input mt-2" value={form.image_url} onChange={e=>setForm(f=>({...f,image_url:e.target.value}))} placeholder="Or upload an image below"/></label>
  <label className="block text-sm sm:col-span-2">Upload product image<input className="input mt-2" type="file" accept="image/*" onChange={e=>uploadImage(e.target.files?.[0])}/></label>
  <button className="btn sm:col-span-2" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add product'}</button></form>
  <section className="mt-8"><div className="flex justify-between items-center"><h2 className="text-2xl font-black">PRODUCTS ({products.length})</h2><button className="text-sm underline" onClick={loadProducts}>Refresh</button></div><div className="grid md:grid-cols-2 gap-4 mt-4">{products.map(p=><article className="card p-4" key={p.id}><div className="flex gap-4">{p.image_url ? <img src={p.image_url} alt={p.name} className="w-24 h-24 object-cover rounded"/> : <div className="w-24 h-24 bg-zinc-900 rounded grid place-items-center text-xs text-zinc-500">NO PHOTO</div>}<div className="min-w-0 flex-1"><h3 className="font-bold">{p.name}</h3><p className="muted text-sm">{p.brand} · ₹{p.price_inr}</p><p className="text-xs text-red-400 mt-1">{p.status}</p><div className="flex gap-4 mt-3 text-sm"><button className="underline" onClick={()=>editProduct(p)}>Edit</button><button className="underline text-red-400" onClick={()=>deleteProduct(p.id)}>Delete</button></div></div></div></article>)}</div></section></>}
  {message && <p aria-live="polite" className="text-sm text-red-300 mt-5">{message}</p>}</div></main>;
}
