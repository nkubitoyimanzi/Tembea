
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const API_BASE_URL = 'http://localhost:5000/api'

type Provider = {
  id: string | number
  name: string
  location: string
  avatar?: string
  isVerified: boolean
  whatsapp: string
}

type ExperienceDetail = {
  id: string | number
  title: string
  category: string
  image: string
  gallery: string[]      
  location: string
  duration: string       
  maxGroupSize: number    
  languages: string[]     
  description: string
  included: string[]     
  goodToKnow: string[]    
  mapQuery: string       
  price: number          
  provider: Provider
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}


function ExperienceDetails() {
  const { id } = useParams<{ id: string }>()

  
  const [experience, setExperience] = useState<ExperienceDetail | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

 
  const [fullName, setFullName] = useState('')
  const [contact, setContact] = useState('')
  const [date, setDate] = useState('')
  const [groupSize, setGroupSize] = useState(1)
  const [message, setMessage] = useState('')

  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  
  useEffect(() => {
    async function loadExperienceDetail() {
      try {
        setIsLoading(true)
        setError(null)

        const response = await fetch(`${API_BASE_URL}/experiences/${id}`)
        if (!response.ok) {
          throw new Error('Could not load experience details.')
        }

        const data: ExperienceDetail = await response.json()
        setExperience(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      loadExperienceDetail()
    }
  }, [id])

  
  async function handleEnquirySubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!experience) return

    try {
      setIsSubmitting(true)
      setSubmitError(null)
      setSubmitSuccess(null)

      const response = await fetch(`${API_BASE_URL}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experienceId: experience.id,
          providerId: experience.provider.id,
          fullName,
          contact,
          date,
          groupSize,
          message,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to send enquiry. Please try again.')
      }

      setSubmitSuccess(
        'Your enquiry has been sent! The provider will contact you soon.'
      )
      setFullName('')
      setContact('')
      setDate('')
      setGroupSize(1)
      setMessage('')
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Something went wrong'
      )
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <div className="min-h-screen bg-[#DDE5E0]">
      <Navbar />

      <main className="px-4 py-8 lg:px-28">
        {isLoading ? (
          <div className="space-y-6">
            <div className="h-6 w-64 animate-pulse rounded bg-gray-300" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="h-80 animate-pulse rounded-2xl bg-gray-300" />
              <div className="h-80 animate-pulse rounded-2xl bg-gray-300" />
            </div>
          </div>
        ) : error || !experience ? (
          <div className="rounded-2xl bg-red-50 p-6 text-red-700">
            {error || 'Experience not found.'}
          </div>
        ) : (
          <>
            
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-600"
            >
              <Link to="/" className="hover:text-green-800 hover:underline">
                Home
              </Link>
              <span>/</span>
              <Link
                to="/#explore"
                className="hover:text-green-800 hover:underline"
              >
                Experiences
              </Link>
              <span>/</span>
              <span className="font-semibold text-gray-900">
                {experience.title}
              </span>
            </nav>

            
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              
              <div className="overflow-hidden rounded-2xl bg-white">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="h-72 w-full object-cover md:h-96"
                />
              </div>

             
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-3">
                {experience.gallery.slice(0, 4).map((photoUrl, index) => (
                  <img
                    key={index}
                    src={photoUrl}
                    alt={`${experience.title} view ${index + 1}`}
                    className="h-32 w-full rounded-xl object-cover md:h-44"
                  />
                ))}
              </div>
            </div>

          
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
              
              <div className="space-y-6">
                
                <span className="inline-block rounded-full bg-[#F26B2A] px-4 py-1.5 text-xs font-bold text-white">
                  {experience.category}
                </span>

               
                <h2 className="text-3xl font-bold text-gray-900 lg:text-4xl">
                  {experience.title}
                </h2>

                
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-gray-700">
                  <span>📍 {experience.location}</span>
                  <span>⏱ {experience.duration}</span>
                  <span>👥 Up to {experience.maxGroupSize} people</span>
                  <span>🗣 {experience.languages.join(', ')}</span>
                </div>

                
                <p className="text-base leading-relaxed text-gray-700">
                  {experience.description}
                </p>

                
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  
                  <div className="rounded-2xl bg-white p-6">
                    <h3 className="text-lg font-bold text-gray-900">
                      What&apos;s included
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
                      {experience.included.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  
                  <div className="rounded-2xl bg-white p-6">
                    <h3 className="text-lg font-bold text-gray-900">
                      Good to know
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
                      {experience.goodToKnow.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                
                <div className="overflow-hidden rounded-2xl bg-white p-4">
                  <h3 className="mb-3 text-lg font-bold text-gray-900">
                    Location: {experience.mapQuery}
                  </h3>
                  <iframe
                    title={`Map of ${experience.mapQuery}`}
                    src={`https://google.com{encodeURIComponent(
                      experience.mapQuery
                    )}&output=embed`}
                    className="h-64 w-full rounded-xl border-0"
                    loading="lazy"
                  />
                </div>
              </div>
              

                
              <div className="space-y-6">
                
                <div className="rounded-2xl bg-white p-6">
                  <p className="text-sm text-gray-500">Indicative price</p>
                  <p className="mt-1 text-2xl font-bold text-[#0F6B4B]">
                    RWF {experience.price.toLocaleString()}{' '}
                    <span className="text-sm font-normal text-gray-600">
                      per person
                    </span>
                  </p>

                  <form onSubmit={handleEnquirySubmit} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Your name
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0F6B4B]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        WhatsApp or email
                      </label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+250 78... or you@example.com"
                        className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0F6B4B]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Date
                        </label>
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0F6B4B]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Group size
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={experience.maxGroupSize}
                          required
                          value={groupSize}
                          onChange={(e) => setGroupSize(Number(e.target.value))}
                          className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0F6B4B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Message
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Any questions or special requests?"
                        className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#0F6B4B]"
                      />
                    </div>

                    {submitSuccess && (
                      <p className="rounded-xl bg-green-50 p-3 text-sm text-green-800">
                        {submitSuccess}
                      </p>
                    )}

                    {submitError && (
                      <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-xl bg-[#F26B2A] py-3 font-bold text-white transition hover:opacity-90 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                    </button>
                  </form>

                  
                  <a
                    href={`https://wa.me/{experience.provider.whatsapp.replace(
                      /\D/g,
                      ''
                    )}?text=${encodeURIComponent(
                      `Hello ${experience.provider.name}, I am interested in "${experience.title}" on TEMBEA.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F6B4B] py-3 font-bold text-white transition hover:opacity-90"
                  >
                    Chat on WhatsApp
                  </a>
                </div>

                
                <div className="rounded-2xl bg-white p-6">
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Hosted by
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    {experience.provider.avatar ? (
                      <img
                        src={experience.provider.avatar}
                        alt={experience.provider.name}
                        className="h-16 w-16 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0F6B4B] text-lg font-bold text-white">
                        {getInitials(experience.provider.name)}
                      </div>
                    )}

                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {experience.provider.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {experience.provider.location}
                      </p>
                      {experience.provider.isVerified && (
                        <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-0.5 text-xs font-semibold text-green-800">
                          ✓ Identity Verified
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      <footer className="px-4 py-8 text-center text-sm text-gray-600 lg:px-28">
        <p>
          <span className="font-semibold text-gray-800">TEMBEA</span> · Explore
          Rwanda, Your Way · Prices are indicative; confirm details and
          licences with each provider.
        </p>
      </footer>
    </div>
  )
}

export default ExperienceDetails


