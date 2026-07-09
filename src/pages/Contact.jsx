import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // No backend wired up yet — this just simulates a submission.
    // To make it real, send the form data to an API route, or a
    // service like Formspree / EmailJS.
    setSubmitted(true)
  }

  return (
    <section className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="text-3xl font-bold tracking-tight">Get In Touch</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Have a project, internship, or just want to say hi? Send a message.
      </p>

      {submitted ? (
        <div className="mt-8 rounded-2xl border border-indigo-200 bg-indigo-50 p-6 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300">
          Thanks for reaching out! This form isn't wired to a backend yet, so
          nothing was actually sent — but here's what it'll say once it is. 🙂
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="Jane Doe"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="jane@example.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              placeholder="Let's build something..."
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-fit rounded-lg bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  )
}
