import React, { useState } from 'react'

export default function ContactForm(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const mailto = `mailto:abc787286@gmail.com?subject=${encodeURIComponent('Portfolio contact from '+name)}&body=${encodeURIComponent(message+'\n\n— '+name+' ('+email+')')}`

  return (
    <form className="max-w-xl" onSubmit={(e)=>{e.preventDefault(); window.location.href = mailto}}>
      <div className="grid grid-cols-1 gap-3">
        <input value={name} onChange={(e)=>setName(e.target.value)} required placeholder="Your name" className="p-3 border rounded" />
        <input value={email} onChange={(e)=>setEmail(e.target.value)} required type="email" placeholder="Your email" className="p-3 border rounded" />
        <textarea value={message} onChange={(e)=>setMessage(e.target.value)} required placeholder="Message" rows={6} className="p-3 border rounded" />
        <div>
          <button className="px-4 py-2 bg-teal-600 text-white rounded">Send</button>
        </div>
      </div>
    </form>
  )
}
