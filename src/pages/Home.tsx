
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import {
  type Experience,
  type Province,
  type Guide,
  MOCK_EXPERIENCES,
  MOCK_PROVINCES,
  MOCK_GUIDES,
} from '../data/mockData'

const simulateDelay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms))


const API_BASE_URL = 'http://localhost:5000/api'

const interests = [
  'All',
  'Museums & Memory',
  'Art & Culture',
  'Adventure',
  'Food & Culinary',
  'Nature & Wildlife',
  'Family',
  'Shopping & Crafts',
]


function getProvinceStyle(text: string) {
  const normalized = text.toLowerCase()

  if (normalized.includes('kigali')) {
    return {
      unselected: 'bg-[#0F6B4B] hover:opacity-90 outline-none',
      selected: 'bg-[#0F6B4B] ring-4 ring-[#0F6B4B]/40',
      title: 'text-white',
      subtitle: 'text-white/85',
      avatar: 'bg-[#0F6B4B] text-white',
    }
  }
  if (normalized.includes('northern')) {
    return {
      unselected: 'bg-[#1E4FB8] hover:opacity-90',
      selected: 'bg-[#1E4FB8] ring-4 ring-[#1E4FB8]/40',
      title: 'text-white',
      subtitle: 'text-white/85',
      avatar: 'bg-[#1E4FB8] text-white',
    }
  }
  if (normalized.includes('southern')) {
    return {
      unselected: 'bg-[#14213D] hover:opacity-90',
      selected: 'bg-[#14213D] ring-4 ring-[#14213D]/40',
      title: 'text-white',
      subtitle: 'text-white/85',
      avatar: 'bg-[#14213D] text-white',
    }
  }
  if (normalized.includes('eastern')) {
    return {
      unselected: 'bg-[#F5B82E] hover:opacity-90',
      selected: 'bg-[#F5B82E] ring-4 ring-[#F5B82E]/50',
      title: 'text-[#14213D]',
      subtitle: 'text-[#14213D]/80',
      avatar: 'bg-[#F5B82E] text-[#14213D]',
    }
  }
  if (normalized.includes('western')) {
    return {
      unselected: 'bg-[#F26B2A] hover:opacity-90',
      selected: 'bg-[#F26B2A] ring-4 ring-[#F26B2A]/40',
      title: 'text-white',
      subtitle: 'text-white/90',
      avatar: 'bg-[#F26B2A] text-white',
    }
  }

  return {
    unselected: 'bg-gray-600 hover:opacity-90',
    selected: 'bg-gray-700 ring-4 ring-gray-400',
    title: 'text-white',
    subtitle: 'text-white/85',
    avatar: 'bg-gray-600 text-white',
  }
}



function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}



function Home() {
  const [search, setSearch] = useState('')
  const [submittedSearch, setSubmittedSearch] = useState('')

  const [selectedInterest, setSelectedInterest] = useState('All')

  const [experiences, setExperiences] = useState<Experience[]>([])

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const [province, setProvince] = useState<Province[]>([])
  const [selectedProvince, setSelectedProvince] = useState<string>('All')

  const [guides, setGuides] = useState<Guide[]>([])
  const [isLoadingGuides, setIsLoadingGuides] = useState<boolean>(true)
  const [guidesError, setGuidesError] = useState<string | null>(null)


  useEffect(() => {
    async function loadProvinces() {
      try {
        await simulateDelay(300)
        setProvince(MOCK_PROVINCES)
      } catch (err) {
        console.error('Error loading provinces:', err)
      }
    }
    loadProvinces()
  }, [])

  useEffect(() => {
    async function loadGuides() {
      try {
        setIsLoadingGuides(true)
        setGuidesError(null)
        await simulateDelay(500)

        const filtered =
          selectedProvince === 'All'
            ? MOCK_GUIDES
            : MOCK_GUIDES.filter((guide) =>
              guide.location
                .toLowerCase()
                .includes(selectedProvince.toLowerCase())
            )

        setGuides(filtered.slice(0, 2))
      } catch (err) {
        setGuidesError(
          err instanceof Error ? err.message : 'Something went wrong'
        )
      } finally {
        setIsLoadingGuides(false)
      }
    }
    loadGuides()
  }, [selectedProvince])

  useEffect(() => {
    async function loadExperiences() {
      try {
        setIsLoading(true)
        setError(null)
        await simulateDelay(600)

        const filtered = MOCK_EXPERIENCES.filter((item) => {
          const matchesCategory =
            selectedInterest === 'All' || item.category === selectedInterest

          const matchesSearch =
            !submittedSearch ||
            item.title.toLowerCase().includes(submittedSearch.toLowerCase()) ||
            item.location.toLowerCase().includes(submittedSearch.toLowerCase())

          return matchesCategory && matchesSearch
        })


        setExperiences(filtered.slice(0, 3))
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        setIsLoading(false)
      }
    }
    loadExperiences()
  }, [submittedSearch, selectedInterest])




    return (
    <div className="min-h-screen bg-[#DDE5E0]">
      <Navbar />

      <main>
        {/* 1. HERO SECTION */}
        <section className="grid grid-cols-1 items-center gap-10 bg-[#0F6B4B] px-4 py-14 lg:grid-cols-[1fr_auto] lg:px-28">
          <div className="text-white">
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
              Explore Rwanda<span className="text-amber-200">, your </span>
              <br />
              <span className="text-amber-200">way.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 lg:text-lg">
              Find local guides, places and experiences across all 30 districts.
              Compare indicative prices and contact providers directly.
            </p>

            <form
              className="mt-6 flex w-full max-w-[600px] gap-2 rounded-2xl bg-white p-2 shadow-md"
              onSubmit={(event) => {
                event.preventDefault()
                setSubmittedSearch(search)
              }}
            >
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Where do you want to go?"
                aria-label="Search destinations"
                className="min-w-0 flex-1 px-3 text-sm text-gray-900 outline-none sm:text-base"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#F26B2A] px-6 py-3 text-sm font-bold text-white transition hover:opacity-90 sm:text-base"
              >
                Search
              </button>
            </form>

            {submittedSearch && (
              <p className="mt-3 text-sm text-amber-200">
                Showing results for: <span className="font-semibold">{submittedSearch}</span>
              </p>
            )}
          </div>

          <img
            src="/images/city.jpg"
            alt="Scenery in Rwanda"
            className="h-72 w-full rounded-2xl object-cover shadow-lg lg:h-[380px] lg:w-[460px] lg:justify-self-end"
          />
        </section>

        {/* 2. BROWSE BY INTEREST SECTION */}
        <section id="explore" className="px-4 py-14 lg:px-28">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 lg:text-3xl">
              Browse by interest
            </h2>
            <Link
              to="/experiences"
              className="text-sm font-semibold text-[#0F6B4B] hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
            {interests.map((interest) => {
              const isActive = selectedInterest === interest
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => setSelectedInterest(interest)}
                  className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#0F6B4B] text-white shadow-sm'
                      : 'bg-white text-gray-700 shadow-sm hover:text-[#0F6B4B]'
                  }`}
                >
                  {interest}
                </button>
              )
            })}
          </div>

          {isLoading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[1, 2, 3].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-80 animate-pulse rounded-2xl bg-white/70"
                />
              ))}
            </div>
          ) : error ? (
            <div className="mt-8 rounded-2xl bg-red-50 p-4 text-red-700">
              {error}
            </div>
          ) : experiences.length === 0 ? (
            <p className="mt-8 text-gray-600">
              No experiences found. Try a different search or category.
            </p>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {experiences.map((experience) => (
                <Link
                  key={experience.id}
                  to={`/experiences/${experience.id}`}
                  className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="p-5">
                    <span className="inline-block rounded-full bg-[#0F6B4B]/10 px-3 py-0.5 text-xs font-semibold text-[#0F6B4B]">
                      {experience.category}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-gray-900">
                      {experience.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-gray-500">
                      {experience.location}
                    </p>
                    <p className="mt-3 font-bold text-[#0F6B4B]">
                      From RWF {experience.price.toLocaleString()}{' '}
                      <span className="text-xs font-normal text-gray-500">
                        per person
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 3. EXPLORE BY PROVINCE SECTION (RESTRAINED WHITE CARDS + ACCENT DOT) */}
        <section id="provinces" className="px-4 py-10 lg:px-28">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 lg:text-3xl">
              Explore by Province
            </h2>
            {selectedProvince !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedProvince('All')}
                className="text-sm font-semibold text-[#0F6B4B] hover:underline"
              >
                Show all provinces
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {province.map((item) => {
              const isSelected = selectedProvince === item.name
              const style = getProvinceStyle(item.name)

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setSelectedProvince(isSelected ? 'All' : item.name)
                  }
                  className={`rounded-2xl p-5 text-left shadow-sm transition focus:outline-none ${
                    isSelected
                      ? 'bg-[#0F6B4B] text-white ring-2 ring-[#0F6B4B]/30'
                      : 'bg-white text-gray-900 hover:-translate-y-0.5 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        isSelected ? 'bg-amber-200' : style.avatar
                      }`}
                    />
                    <h3 className="font-bold">{item.name}</h3>
                  </div>
                  <p
                    className={`mt-1.5 text-sm ${
                      isSelected ? 'text-white/80' : 'text-gray-500'
                    }`}
                  >
                    {item.districtCount} Districts
                  </p>
                </button>
              )
            })}
          </div>
        </section>

        {/* 4. MEET YOUR GUIDE SECTION */}
        <section id="guides" className="px-4 py-14 lg:px-28">
          <h2 className="text-2xl font-bold text-gray-900 lg:text-3xl">
            Meet Your Guide
          </h2>

          {isLoadingGuides ? (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {[1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-28 animate-pulse rounded-2xl bg-white/70"
                />
              ))}
            </div>
          ) : guidesError ? (
            <div className="mt-6 rounded-2xl bg-red-50 p-4 text-red-700">
              {guidesError}
            </div>
          ) : guides.length === 0 ? (
            <p className="mt-6 text-gray-600">
              No verified guides found in this province yet.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {guides.map((guide) => (
                <article
                  key={guide.id}
                  className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0F6B4B] text-lg font-bold text-white">
                    {getInitials(guide.name)}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {guide.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {guide.location}
                    </p>

                    {guide.isVerified && (
                      <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#0F6B4B]/10 px-3 py-0.5 text-xs font-semibold text-[#0F6B4B]">
                        ✓ Identity Verified
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 5. BECOME A PROVIDER BANNER */}
        <section className="px-4 pb-16 lg:px-28">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0F6B4B] p-8 text-white shadow-sm md:flex-row md:items-center lg:p-10">
            <div>
              <h2 className="text-2xl font-bold lg:text-3xl">
                Are you a guide or experience host?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/85 lg:text-base">
                Join free. Get a profile page and receive enquiries directly by
                WhatsApp or email.
              </p>
            </div>

            <Link
              to="/become-provider"
              className="shrink-0 rounded-xl bg-[#F26B2A] px-6 py-3 text-sm font-bold text-white transition hover:opacity-90 lg:text-base"
            >
              Become a Provider
            </Link>
          </div>
        </section>
      </main>

      {/* 6. FOOTER */}
      <footer className="border-t border-slate-200/80 bg-white px-4 py-6 text-center text-xs text-slate-500 lg:px-28">
        <span className="font-semibold text-slate-900">TEMBEA</span> · Explore
        Rwanda, Your Way · Prices are indicative; confirm details and licences
        with each provider.
      </footer>
    </div>
  )
}

export default Home
