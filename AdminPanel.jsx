import { useState } from 'react'

export default function AdminPanel(){ 
  const [form, setForm] = useState({nombre:'', precio:'', imagen_url:'', stock:0})
  async function submit(e){
    e.preventDefault()
    const res = await fetch('/api/products', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    if (res.ok) {
      alert('Producto agregado')
      setForm({nombre:'', precio:'', imagen_url:'', stock:0})
    } else {
      alert('Error')
    }
  }
  return (
    <div className="card" style={{marginTop:20}}>
      <h3>Admin - Añadir producto</h3>
      <form onSubmit={submit} style={{display:'grid', gap:8}}>
        <input placeholder="Nombre" value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})} />
        <input placeholder="Precio" value={form.precio} onChange={e=>setForm({...form,precio:e.target.value})} />
        <input placeholder="Imagen URL" value={form.imagen_url} onChange={e=>setForm({...form,imagen_url:e.target.value})} />
        <input placeholder="Stock" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})} />
        <button type="submit">Guardar</button>
      </form>
    </div>
  )
}
