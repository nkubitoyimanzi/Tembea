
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
        <section className="grid grid-cols-1 items-center gap-8 bg-green-900 px-4 py-12 lg:grid-cols-[1fr_auto] lg:px-28 ">
          <div className="text-white">
            <h1 className="text-4xl font-bold lg:text-5xl">
              Explore Rwanda<span className="text-amber-200">, your </span>
              <br />
              <span className="text-amber-200">way.</span>
            </h1>
            <p className="mt-4 text-lg text-green-100">
              Find local guides, places and experiences across all 30 <br />
              districts. Compare indicative prices and contact providers
              <br /> directly.
            </p>

            <form
              className="mt-4 flex w-full max-w-[620px] gap-2 rounded-xl bg-white p-2"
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
                className="min-w-0 flex-1 px-3 text-gray-900 outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-amber-600 px-6 py-3 font-bold text-black hover:bg-amber-700"
              >
                Search
              </button>
            </form>

            {submittedSearch && (
              <p className="mt-4 text-sm text-amber-200">
                Showing results for: {submittedSearch}
              </p>
            )}
          </div>

          <img
            src="/images/city.jpg"
            alt="Scenery in Rwanda"
            className="h-72 w-full rounded-2xl object-cover lg:h-[400px] lg:w-[480px] lg:justify-self-end"
          />
        </section>

        <section id="explore" className="px-4 py-16 lg:px-28">
          <h2 className="text-3xl font-bold">Browse by interest</h2>

          <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
            {interests.map((interest) => {
              const isActive = selectedInterest === interest
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => setSelectedInterest(interest)}
                  className={`shrink-0 rounded-full  px-4 py-2 transition ${isActive
                      ? 'border-[#F26B2A] bg-[#F26B2A] text-white'
                      : 'border-gray-300 bg-white text-black hover:border-[#F26B2A] hover:text-[#F26B2A]'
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
                  className="h-80 animate-pulse rounded-2xl bg-gray-200"
                />
              ))}
            </div>
          ) : error ? (
            <div className="mt-8 rounded-xl bg-red-50 p-4 text-red-700">
              {error}
            </div>
          ) : experiences.length === 0 ? (
            <p className="mt-8 text-gray-500">
              No experiences found. Try a different search or category.
            </p>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {experiences.map((experience) => (

                <Link
                  key={experience.id}
                  to={`/experiences/${experience.id}`}
                  className="block overflow-hidden rounded-2xl border border-gray-200 transition hover:shadow-md"
                >
                  <article
                    key={experience.id}
                    className="overflow-hidden rounded-2xl bg-white shadow-sm"
                  >
                    <img
                      src={experience.image}
                      alt={experience.title}
                      className="h-52 w-full object-cover"
                    />
                    <div className="p-4">
                      <h3 className="text-xl font-bold">{experience.title}</h3>
                      <p className="mt-3 text-sm text-gray-500">{experience.location} - {experience.duration}</p>
                      <p className="mt-2 font-bold text-green-800">
                        From RWF {experience.price.toLocaleString()} per person
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </section>



      </main>


      <section id="provinces" className="px-4 py-1 lg:px-30">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">Explore by Province</h2>
          {selectedProvince !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedProvince('All')}
              className="text-sm font-semibold text-green-700 hover:underline"
            >
              Show all provinces
            </button>
          )}
        </div>


        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {province.map((province) => {
            const isSelected = selectedProvince === province.name
            const style = getProvinceStyle(province.name)

            return (
              <button
                key={province.id}
                type="button"
                onClick={() =>
                  setSelectedProvince(isSelected ? 'All' : province.name)
                }
                className={`rounded-2xl shadow-sm p-4 text-left transition focus:outline-none ${isSelected ? style.selected : style.unselected
                  }`}
              >
                <h3 className={`font-bold ${style.title}`}>{province.name}</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {province.districtCount} Districts
                </p>
              </button>
            )
          })}
        </div>
      </section>




      <section id="guides" className="px-6 py-15 lg:px-30">
        <h2 className="text-3xl font-bold">Meet Your Guide</h2>

        {isLoadingGuides ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-32 animate-pulse rounded-2xl bg-gray-200"
              />
            ))}
          </div>
        ) : guidesError ? (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
            {guidesError}
          </div>
        ) : guides.length === 0 ? (
          <p className="mt-6 text-gray-500">
            No verified guides found in this province yet.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-2 md:grid-cols-2">
            {guides.map((guide) => (
              <article
                key={guide.id}
                className="flex items-center gap-4 rounded-2xl shadow-sm bg-white p-4"
              >

                <div
                  className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-xl font-bold ${getProvinceStyle(guide.location).avatar
                    }`}
                >
                  {getInitials(guide.name)}
                </div>



                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {guide.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {guide.location}
                  </p>

                  {guide.isVerified && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                      ✓ Identity Verified
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

      </section>

      <section className="px-4 pt-8 pb-20 lg:px-28">
        <div className="flex flex-col items-start justify-between gap-2 rounded-2xl bg-[#14213D] px-6 py-10 text-white md:flex-row md:items-center lg:px-16">
          <div>
            <h2 className="text-2xl font-bold lg:text-3xl">
              Are you a guide or experience host?
            </h2>
            <p className="mt-2 text-base text-white/85 lg:text-lg">
              Join free. Get a profile page and receive enquiries directly by
              WhatsApp or email.
            </p>
          </div>

          <a
            href="/become-provider"
            className="shrink-0 rounded-xl bg-[#F26B2A] px-6 py-3.5 font-bold text-black transition hover:opacity-90"
          >
            Become a Provider
          </a>
        </div>
      </section>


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

export default Home
