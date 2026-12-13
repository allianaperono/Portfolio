import { useState } from 'react'

const socials = [
  { id: 1, name: 'GitHub', url: 'https://github.com/allianaperono' },
  { id: 2, name: 'LinkedIn', url: 'https://www.linkedin.com/in/alliana-grace-s-perono-218946298' },
  { id: 3, name: 'Email', url: 'mailto:aiperono@student.apc.edu.ph' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)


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

  const inputStyle =
    'mt-1 w-full rounded-xl border-2 border-[#4a2a5e] bg-[#f4f0e2] px-3 py-2 text-black outline-none focus:border-[#8b3dff] focus:ring-2 focus:ring-[#8b3dff] dark:border-[#b886d6] dark:bg-[#1b0d2e] dark:text-white dark:focus:border-[#c9a0ff] dark:focus:ring-[#c9a0ff]'
  const errorStyle = 'mt-1 font-bold text-berry dark:text-[#ff8a8a]'

  return (
    <section id="contact" className="@container relative">
      <h2 className="sticker text-[12cqw] text-[#f8b3b9] [--stroke:#4a2a5e] dark:text-[#d9b8ff] dark:[--stroke:#1b0d2e]">
        Contacts
      </h2>

      <div className="mt-[2.5cqw] rounded-[3cqw] border-[0.5cqw] border-[#f4c15a] bg-[#fbea8c] p-6 text-black sm:p-[3.5cqw] dark:border-[#b886d6] dark:bg-[#2b1b3d] dark:text-white">
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="font-bold">Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} className={inputStyle} />
            {errors.name && <p className={errorStyle}>{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="font-bold">Email</label>
            <input id="email" name="email" value={form.email} onChange={handleChange} className={inputStyle} />
            {errors.email && <p className={errorStyle}>{errors.email}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="font-bold">Message</label>
            <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} className={inputStyle} />
            {errors.message && <p className={errorStyle}>{errors.message}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" className="btn">Send message</button>
            {sent && <p className="font-bold">Thank you! Your message was sent.</p>}
          </div>
        </form>

        <ul className="mt-6 flex flex-wrap gap-3 border-t-2 border-[#f4c15a] pt-6 dark:border-[#6b4a8c]">
          {socials.map((social) => (
            <li key={social.id}>
              <a href={social.url} target="_blank" rel="noreferrer" className="btn">
                {social.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}