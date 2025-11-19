// Claims and contact area
'use client';
import { useState } from 'react';
function ContactForm() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
  
    function submit(e) {
      e.preventDefault()
      setLoading(true)
      // fake async submission - in production, replace with fetch/post
      setTimeout(() => {
        setLoading(false)
        alert('Thanks! We received your request.')
        setName('')
        setEmail('')
        setMessage('')
      }, 900)
    }
  
    return (
      <form onSubmit={submit} className="mt-4 space-y-3">
        <div>
          <label className="sr-only">Your name</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-md p-3 border border-slate-200" />
        </div>
        <div>
          <label className="sr-only">Email</label>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-md p-3 border border-slate-200" />
        </div>
        <div>
          <label className="sr-only">Message</label>
          <textarea required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help?" rows={4} className="w-full rounded-md p-3 border border-slate-200" />
        </div>
        <div>
          <button type="submit" disabled={loading} className="bg-indigo-600 text-white py-2 px-4 rounded-md">{loading ? 'Submitting...' : 'Submit your request'}</button>
        </div>
  
        <div className="text-xs text-slate-500">Or email us directly at <a className="text-indigo-600 underline" href="mailto:info@globalbushtratour.com">info@globalbushtratour.com</a></div>
      </form>
    )
  }
function ClaimsAndContact() {
    return (
      <>
      
      <h2 className="text-2xl font-bold mx-auto text-center">Claims and Contact</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="font-bold">What happens in case of claim or refund?</h4>
          <p className="mt-3 text-sm text-slate-600">Clear steps to get your claim processed quickly.</p>
  
          <div className="mt-4 grid grid-cols-1 gap-3">
            <div className="p-4 border rounded-lg bg-slate-50">
              <h5 className="font-semibold">Medical claim process</h5>
              <ol className="text-sm text-slate-600 mt-2 list-decimal list-inside">
                <li>Contact emergency services (available 24/7)</li>
                <li>Report your incident to us</li>
                <li>Submit supporting documents</li>
              </ol>
              <button className="mt-3 inline-block bg-indigo-600 text-white py-2 px-4 rounded-lg">View the full process</button>
            </div>
  
            <div className="p-4 border rounded-lg bg-slate-50">
              <h5 className="font-semibold">Refund process</h5>
              <ol className="text-sm text-slate-600 mt-2 list-decimal list-inside">
                <li>Submit refund request through our form</li>
                <li>Provide reservation evidence (if needed)</li>
                <li>Receive your refund</li>
              </ol>
              <button className="mt-3 inline-block bg-indigo-600 text-white py-2 px-4 rounded-lg">View more information</button>
            </div>
          </div>
        </div>
  
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="font-bold">Let's get in touch!</h4>
          <p className="mt-2 text-sm text-slate-600">If you are using an affiliate or broker, this form will not work for you. Please email us at info@globalbushtratour.com instead.</p>
  
          <ContactForm />
        </div>
      </div>
      </>
    )
  }
  export default ClaimsAndContact;