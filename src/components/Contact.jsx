import { useState } from 'react'

const socials = [
  { id: 1, name: 'GitHub', url: 'https://github.com/yourusername' },
  { id: 2, name: 'LinkedIn', url: 'https://linkedin.com/in/yourusername' },
  { id: 3, name: 'Email', url: 'mailto:you@example.com' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  // update the field that was typed in
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newErrors = {}
    if (form.name.trim() === '') newErrors.name = 'Please enter your name.'
    if (!form.email.includes('@')) newErrors.email = 'Please enter a valid email.'
    if (form.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters.'

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    } else {
      setSent(false)
    }
  }

  const inputStyle = 'w-full rounded-xl border-2 border-plum bg-white px-3 py-2 text-black'

  return (
    <section id="contact" className="panel">
      <h2 className="text-4xl font-extrabold text-plum dark:text-grape">Contact</h2>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label htmlFor="name" className="font-bold">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} className={inputStyle} />
          {errors.name && <p className="font-bold text-berry">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="font-bold">Email</label>
          <input id="email" name="email" value={form.email} onChange={handleChange} className={inputStyle} />
          {errors.email && <p className="font-bold text-berry">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="message" className="font-bold">Message</label>
          <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} className={inputStyle} />
          {errors.message && <p className="font-bold text-berry">{errors.message}</p>}
        </div>

        <button type="submit" className="btn">Send message</button>
        {sent && <p className="font-bold">Thank you! Your message was sent.</p>}
      </form>

      <ul className="mt-6 flex flex-wrap gap-3">
        {socials.map((social) => (
          <li key={social.id}>
            <a href={social.url} target="_blank" rel="noreferrer" className="btn">
              {social.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}