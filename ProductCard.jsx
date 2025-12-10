export default function ProductCard({ producto, onAdd }) {
  return (
    <div className="card" style={{display:'flex', flexDirection:'column', gap:8}}>
      <img src={producto.imagen_url || '/placeholder.png'} alt={producto.nombre} style={{width:'100%', height:180, objectFit:'cover', borderRadius:8}} />
      <div>
        <h3 style={{margin:0}}>{producto.nombre}</h3>
        <p style={{margin:'6px 0'}}>${producto.precio}</p>
        <p style={{margin:0, fontSize:12, color:'#666'}}>{producto.stock} en stock</p>
        <button onClick={() => onAdd(producto)} style={{marginTop:8, padding:'8px 12px', borderRadius:8}}>Agregar</button>
      </div>
    </div>
  )
}
