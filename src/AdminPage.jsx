import { useState } from 'react'

const KEY = 'moment-kita-invitations'
const empty = { groom:'', bride:'', date:'', venue:'', address:'', maps:'', groomParents:'', brideParents:'', akadTime:'08.00 WIB - Selesai', receptionTime:'11.00 - 14.00 WIB', template:'Eternal Love' }
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }

export default function AdminPage() {
  const [items,setItems] = useState(read)
  const [form,setForm] = useState(empty)
  const [editing,setEditing] = useState('')
  const [message,setMessage] = useState('')
  const update = e => setForm({...form,[e.target.name]:e.target.value})
  const save = e => {
    e.preventDefault()
    const id = editing || `${Date.now()}`
    const record = {...form,id,dateISO:form.date ? `${form.date}T08:00:00` : ''}
    const next = editing ? items.map(x=>x.id===editing?record:x) : [record,...items]
    localStorage.setItem(KEY,JSON.stringify(next)); setItems(next); setForm(empty); setEditing('')
    setMessage(editing?'Data undangan diperbarui.':'Undangan berhasil dibuat.')
  }
  const edit = item => { setForm({...empty,...item}); setEditing(item.id); window.scrollTo({top:0,behavior:'smooth'}) }
  const remove = id => { if(!confirm('Hapus undangan ini?')) return; const next=items.filter(x=>x.id!==id); localStorage.setItem(KEY,JSON.stringify(next)); setItems(next); setMessage('Undangan dihapus.') }
  const link = id => `${location.origin}${location.pathname}?invite=${encodeURIComponent(id)}&to=Tamu+Undangan`
  const copy = async id => { try { await navigator.clipboard.writeText(link(id)); setMessage('Link berhasil disalin.') } catch { setMessage(link(id)) } }
  const field = (label,name,type='text',required=false) => <label style={S.label}>{label}<input style={S.input} name={name} type={type} value={form[name]||''} onChange={update} required={required}/></label>
  return <main style={S.page}>
    <header style={S.header}><a href="/" style={S.logo}>MOMENT<span style={{color:'#b99555'}}>KITA.</span></a><a href="/" style={S.back}>Lihat Website ↗</a></header>
    <p style={S.kicker}>WORKSPACE · MOMENT KITA</p><h1 style={S.heading}>Dashboard Admin</h1>
    <section style={S.panel}><h2 style={S.sub}>{editing?'Edit Undangan':'Buat Undangan Baru'}</h2>
      <form onSubmit={save} style={S.grid}>
        {field('Nama mempelai pria','groom','text',true)}
        {field('Nama mempelai wanita','bride','text',true)}
        {field('Orang tua mempelai pria','groomParents')}
        {field('Orang tua mempelai wanita','brideParents')}
        {field('Tanggal acara','date','date',true)}
        <label style={S.label}>Desain<select style={S.input} name="template" value={form.template} onChange={update}><option>Eternal Love</option><option>Golden Hour</option><option>The Memories</option></select></label>
        {field('Waktu akad','akadTime')}
        {field('Waktu resepsi','receptionTime')}
        {field('Nama gedung/lokasi','venue','text',true)}
        {field('Alamat acara','address','text',true)}
        <div style={{gridColumn:'1/-1'}}>{field('Link Google Maps','maps')}</div>
        <div style={{gridColumn:'1/-1',display:'flex',gap:10,flexWrap:'wrap'}}><button style={S.button}>{editing?'Simpan Perubahan':'Simpan Undangan'}</button>{editing&&<button type="button" style={S.secondary} onClick={()=>{setEditing('');setForm(empty)}}>Batal</button>}</div>
      </form>
      {message&&<p style={S.message}>{message}</p>}
    </section>
    <section style={{marginTop:38}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><h2 style={S.sub}>Daftar Undangan</h2><span style={{fontSize:12,color:'#827b6e'}}>{items.length} data</span></div>
      {!items.length?<p style={S.empty}>Belum ada undangan. Isi formulir di atas untuk membuat undangan pertama.</p>:items.map(item=><article key={item.id} style={S.card}>
        <div><small style={{color:'#a4874e'}}>{item.template}</small><h3 style={{font:'22px Georgia',fontWeight:400,margin:'7px 0'}}>{item.groom} & {item.bride}</h3><small>{item.date} · {item.venue}</small></div>
        <div style={{display:'flex',gap:7,flexWrap:'wrap'}}><button style={S.secondary} onClick={()=>copy(item.id)}>Salin Link</button><button style={S.secondary} onClick={()=>edit(item)}>Edit</button><button style={S.danger} onClick={()=>remove(item.id)}>Hapus</button><a style={S.textLink} href={`?invite=${encodeURIComponent(item.id)}&to=Tamu+Undangan`} target="_blank">Pratinjau ↗</a></div>
      </article>)}
    </section>
    <p style={S.warning}>PENTING: data saat ini tersimpan di browser/perangkat ini saja. Agar pelanggan bisa membuka link dari HP mereka, tahap berikutnya kita sambungkan database online dan hosting.</p>
  </main>
}
const S={
 page:{maxWidth:1000,margin:'auto',padding:'0 22px 60px',fontFamily:'Arial,sans-serif',color:'#302d26'},
 header:{height:75,display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid #e8e2d6'},
 logo:{font:'22px Georgia',letterSpacing:1,textDecoration:'none',color:'#302d26'},back:{fontSize:12,color:'#8b754c',textDecoration:'none'},
 kicker:{fontSize:10,letterSpacing:3,color:'#aa8b52',marginTop:40},heading:{font:'42px Georgia',fontWeight:400,margin:'10px 0 25px'},
 panel:{background:'#fff',padding:25,border:'1px solid #e9e3d8'},sub:{font:'26px Georgia',fontWeight:400,margin:'0 0 22px'},
 grid:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:15},
 label:{display:'block',fontSize:12,color:'#696257'},input:{display:'block',width:'100%',boxSizing:'border-box',padding:12,marginTop:6,border:'1px solid #ded8cc',background:'#fff',fontSize:13},
 button:{background:'#b99555',color:'#fff',border:'1px solid #b99555',padding:'13px 20px',cursor:'pointer'},
 secondary:{background:'#fff',border:'1px solid #b99555',color:'#92723f',padding:'9px 13px',cursor:'pointer',fontSize:12},
 danger:{background:'#fff',border:'1px solid #c88d83',color:'#a14d42',padding:'9px 13px',cursor:'pointer',fontSize:12},
 message:{background:'#f0ede4',padding:12,fontSize:12,color:'#75613e'},empty:{background:'#f0ede4',padding:25,textAlign:'center',fontSize:13,color:'#827b6e'},
 card:{background:'#fff',border:'1px solid #e9e3d8',padding:18,marginTop:12,display:'flex',justifyContent:'space-between',alignItems:'center',gap:15,flexWrap:'wrap'},
 textLink:{fontSize:12,color:'#92723f',textDecoration:'none',padding:8},warning:{marginTop:25,padding:15,background:'#f0ede4',fontSize:12,lineHeight:1.7,color:'#766e60'}
}
