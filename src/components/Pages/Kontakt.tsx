import { useState } from 'react'

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

export default function Kontakt() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [nameError, setNameError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [messageError, setMessageError] = useState('')

  const validate = () => {
    let isValid = true

    if (!name.trim()) {
      setNameError('Indtast dit navn')
      isValid = false
    } else {
      setNameError('')
    }

    if (!email.trim()) {
      setEmailError('Indtast din email')
      isValid = false
    } else if (!EMAIL_REGEX.test(email)) {
      setEmailError('Indtast en gyldig email')
      isValid = false
    } else {
      setEmailError('')
    }

    if (!message.trim()) {
      setMessageError('Indtast din besked')
      isValid = false
    } else {
      setMessageError('')
    }

    return isValid
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (validate()) {
      alert('Tak for din besked!')
    }
  }

  return (
    <section className="px-6 sm:px-8 lg:px-10 py-8" aria-labelledby="kontakt-heading">
      <h1 id="kontakt-heading" className="text-2xl font-bold text-text mb-6">Kontakt os</h1>

      <form onSubmit={handleSubmit} className="max-w-xl space-y-4" noValidate>
        <div>
          <label htmlFor="name" className="block text-gray-700 mb-1">
            Dit navn: <span className="text-login-star">*</span>
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 bg-input focus:outline-none focus:ring-1 focus:ring-text"
          />
          {nameError && <p className="text-login-star text-sm mt-1">{nameError}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-gray-700 mb-1">
            Din email: <span className="text-login-star">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 bg-input focus:outline-none focus:ring-1 focus:ring-text"
          />
          {emailError && <p className="text-login-star text-sm mt-1">{emailError}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-gray-700 mb-1">
            Din besked: <span className="text-login-star">*</span>
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="w-full border border-gray-300 rounded-md p-2 bg-input focus:outline-none focus:ring-1 focus:ring-text resize-y"
          />
          {messageError && <p className="text-login-star text-sm mt-1">{messageError}</p>}
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 bg-line text-button-text font-medium rounded-md hover:opacity-90 transition-opacity"
        >
          Send
        </button>
      </form>
    </section>
  )
}
