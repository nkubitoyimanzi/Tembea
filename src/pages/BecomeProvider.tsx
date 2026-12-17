import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const API_BASE_URL = 'http://localhost:5000/api'
const BIO_MAX = 600

const provinceDistricts: Record<string, string[]> = {
  'Kigali City': ['Gasabo', 'Kicukiro', 'Nyarugenge'],
  'Northern Province': ['Burera', 'Gakenke', 'Gicumbi', 'Musanze', 'Rulindo'],
  'Southern Province': [
    'Gisagara', 'Huye', 'Kamonyi', 'Muhanga',
    'Nyamagabe', 'Nyanza', 'Nyaruguru', 'Ruhango',
  ],
  'Eastern Province': [
    'Bugesera', 'Gatsibo', 'Kayonza', 'Kirehe',
    'Ngoma', 'Nyagatare', 'Rwamagana',
  ],
  'Western Province': [
    'Karongi', 'Ngororero', 'Nyabihu', 'Nyamasheke',
    'Rubavu', 'Rusizi', 'Rutsiro',
  ],
}

const languageOptions = ['English', 'Kinyarwanda', 'Français']

const roles = ['Local Guide', 'Experience Host'] as const

type Role = (typeof roles)[number]

const inputClass =
  'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#0F6B4B]'

function Field({
  label,
  htmlFor,
  className = '',
  children,
}: {
  label: string
  htmlFor: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-gray-800">
        {label}
      </label>
      {children}
    </div>
  )
}

function BecomeProvider() {
  const [role, setRole] = useState<Role>('Local Guide')
  const [fullName, setFullName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [email, setEmail] = useState('')
  const [province, setProvince] = useState('Southern Province')
  const [district, setDistrict] = useState('Nyanza')
  const [languages, setLanguages] = useState<string[]>(['English', 'Kinyarwanda'])
  const [rdbLicense, setRdbLicense] = useState('')
  const [bio, setBio] = useState('')

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

    function handleProvinceChange(newProvince: string) {
    setProvince(newProvince)
    setDistrict(provinceDistricts[newProvince]?.[0] ?? '')
  }

  function toggleLanguage(lang: string) {
    setLanguages((current) =>
      current.includes(lang)
        ? current.filter((item) => item !== lang)
        : [...current, lang]
    )
  }

    async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitError(null)

    if (!fullName.trim() || !bio.trim()) {
      setSubmitError('Please enter your name .')
      return
    }
    if (!/^\+?[\d\s()-]{9,20}$/.test(whatsapp.trim())) {
      setSubmitError('Please enter a valid WhatsApp number')
      return
    }
    if (languages.length === 0) {
      setSubmitError('Please select at least one language.')
      return
    }

    try {
      setIsSubmitting(true)

      
      await new Promise((resolve) => setTimeout(resolve, 800))

    
      console.log('Mock Provider Submitted:', {
        role,
        fullName: fullName.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        province,
        district,
        location: `${district}, ${province}`,
        languages,
        rdbLicense: rdbLicense.trim(),
        bio: bio.trim(),
      })

      setSubmitted(true)
      setFullName('')
      setWhatsapp('')
      setEmail('')
      setRdbLicense('')
      setBio('')
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Something went wrong'
      )
    } finally {
      setIsSubmitting(false)
    }
  }


  return (
    <div className="flex min-h-dvh flex-col bg-[#DDE5E0] lg:h-dvh lg:overflow-hidden">
      <Navbar />

      <main className="flex min-h-0 flex-1 flex-col px-4 py-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 self-start text-sm text-gray-600">
          <Link to="/" className="hover:text-[#0F6B4B] hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-gray-900">Become a Provider</span>
        </nav>

        <div className="mx-auto my-auto w-full max-w-4xl py-2">

          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="bg-green-900 px-6 py-5 text-white">
              <h1 className="text-xl font-bold">
                Become a <span className="text-amber-200">TEMBEA</span> Provider
              </h1>
              <p className="mt-0.5 text-sm text-green-100">
                Join free and receive enquiries directly by WhatsApp or email.
              </p>
            </div>

            {submitted ? (
              <div role="status" className="px-6 py-16 text-center">
                <h2 className="text-xl font-bold text-gray-900">Profile submitted</h2>
                <p className="mt-2 text-sm text-gray-600">
                  We will review your details for the Identity Verified badge.
                </p>
                <Link to="/" className="mt-6 inline-block rounded-lg bg-[#0F6B4B] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90">
                  Back to home
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-4 gap-y-4 p-7 sm:grid-cols-2 lg:grid-cols-3">
                <Field label="I am a" htmlFor="role">
                  <select id="role" value={role} onChange={(e) => setRole(e.target.value as Role)} className={inputClass}>
                    {roles.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Full name" htmlFor="fullName">
                  <input id="fullName" required autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" className={inputClass} />
                </Field>
                <Field label="WhatsApp number" htmlFor="whatsapp">
                  <input id="whatsapp" type="tel" required autoComplete="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+250 789 74 ...." className={inputClass} />
                </Field>
                <Field label="Email" htmlFor="email">
                  <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} />
                </Field>
                <Field label="Province" htmlFor="province">
                  <select id="province" value={province} onChange={(e) => handleProvinceChange(e.target.value)} className={inputClass}>
                    {Object.keys(provinceDistricts).map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </Field>
                <Field label="District" htmlFor="district">
                  <select id="district" value={district} onChange={(e) => setDistrict(e.target.value)} className={inputClass}>
                    {(provinceDistricts[province] ?? []).map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </Field>

                <div role="group" aria-labelledby="languages-label" className="lg:col-span-2">
                  <p id="languages-label" className="text-sm font-semibold text-gray-800">Languages</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {languageOptions.map((lang) => {
                      const active = languages.includes(lang)
                      return (
                        <button
                          key={lang}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleLanguage(lang)}
                          className={`rounded-lg border px-3 py-2 text-sm ${
                            active
                              ? 'border-[#0F6B4B] bg-[#0F6B4B] text-white'
                              : 'border-gray-300 bg-white text-gray-700 hover:border-[#0F6B4B]'
                          }`}
                        >
                          {lang}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <Field label="RDB license or ID (optional)" htmlFor="rdbLicense">
                  <input id="rdbLicense" value={rdbLicense} onChange={(e) => setRdbLicense(e.target.value)} placeholder="RDB License or ID" className={inputClass} />
                </Field>

                <Field label="About you and your experiences" htmlFor="bio" className="sm:col-span-2 lg:col-span-3">
                  <textarea id="bio" rows={3} required maxLength={BIO_MAX} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Describe the tours or experiences you offer..." className={`${inputClass} resize-none`} />
                </Field>

                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center lg:col-span-3">
                  {submitError && (
                    <p role="alert" className="text-sm text-red-700">{submitError}</p>
                  )}
                  <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#F26B2A] px-6 py-2.5 text-sm font-bold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:ml-auto sm:w-auto sm:shrink-0">
                    {isSubmitting ? 'Submitting...' : 'Become a Provider'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

       <footer className="bg-white px-4 py-8 text-center text-sm text-gray-500 lg:px-28">
        <p>
          <span className="font-semibold text-gray-700 bg-white">TEMBEA</span> · Explore
          Rwanda, Your Way · Prices are indicative; confirm details and
          licences with each provider.
        </p>
      </footer>
    </div>
  )
}

export default BecomeProvider