import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { type Experience, MOCK_EXPERIENCES } from '../data/mockData'


const API_BASE_URL = 'http://localhost:5000/api'

const categoryOptions = [
  'Art & Culture',
  'Food & Culinary',
  'Adventure',
  'Nature & Wildlife',
  'Family',
]

const districtOptions = [
  'All Districts',
  'Gasabo',
  'Kicukiro',
  'Nyarugenge',
  'Musanze',
  'Nyanza',
  'Rubavu',
  'Huye',
  'Kayonza',
]

const languageOptions = ['English', 'Kinyarwanda', 'Français']

type FilterState = {
  categories: string[]
  district: string
  minBudget: string
  maxBudget: string
  languages: string[]
}

function Experiences(){

 const [draftCategories, setDraftCategories] = useState<string[]>([
    'Art & Culture',
  ])

  const [draftDistrict, setDraftDistrict] = useState<string>('All Districts')
  const [draftMinBudget, setDraftMinBudget] = useState<string>('')
  const [draftMaxBudget, setDraftMaxBudget] = useState<string>('')
  const [draftLanguages, setDraftLanguages] = useState<string[]>(['English'])

    const [appliedFilters, setAppliedFilters] = useState<FilterState>({
    categories: ['Art & Culture'],
    district: 'All Districts',
    minBudget: '',
    maxBudget: '',
    languages: ['English'],
  })

  const [sortBy, setSortBy] = useState<string>('relevant')
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [totalPages, setTotalPages] = useState<number>(1)
  const cardsPerPage = 6

  const [experiences, setExperiences] = useState<Experience[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  function toggleCheckbox(
    value: string,
    currentList: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) {
    if (currentList.includes(value)) {
      setter(currentList.filter((item) => item !== value))
    } else {
      setter([...currentList, value])
    }
  }

  function handleApplyFilters(event: React.FormEvent) {
    event.preventDefault()
    setCurrentPage(1) 
    setAppliedFilters({
      categories: draftCategories,
      district: draftDistrict,
      minBudget: draftMinBudget,
      maxBudget: draftMaxBudget,
      languages: draftLanguages,
    })
  }

  function handleResetFilters() {
    const emptyFilters: FilterState = {
      categories: [],
      district: 'All Districts',
      minBudget: '',
      maxBudget: '',
      languages: [],
    }
    setDraftCategories([])
    setDraftDistrict('All Districts')
    setDraftMinBudget('')
    setDraftMaxBudget('')
    setDraftLanguages([])
    setCurrentPage(1)
    setAppliedFilters(emptyFilters)
  }

   useEffect(() => {
    async function loadExperiences() {
      try {
        setIsLoading(true)
        setError(null)

        const params = new URLSearchParams()

        if (appliedFilters.categories.length > 0) {
          params.append('categories', appliedFilters.categories.join(','))
        }
        if (appliedFilters.district !== 'All Districts') {
          params.append('district', appliedFilters.district)
        }
        if (appliedFilters.minBudget) {
          params.append('minPrice', appliedFilters.minBudget)
        }
        if (appliedFilters.maxBudget) {
          params.append('maxPrice', appliedFilters.maxBudget)
        }
        if (appliedFilters.languages.length > 0) {
          params.append('languages', appliedFilters.languages.join(','))
        }

        params.append('sort', sortBy)
        params.append('page', String(currentPage))
        params.append('limit', String(cardsPerPage))

        const response = await fetch(
          `${API_BASE_URL}/experiences?${params.toString()}`
        )

        if (!response.ok) {
          throw new Error('Could not load experiences. Please try again.')
        }
        const data: { items: Experience[]; totalPages: number } =
          await response.json()

        setExperiences(data.items)
        setTotalPages(data.totalPages || 1)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        setIsLoading(false)
      }
    }

    loadExperiences()
  }, [appliedFilters, sortBy, currentPage])


   return (
    <div className="min-h-screen bg-[#DDE5E0]">
      <Navbar />

      <main className="px-4 py-8 lg:px-28">
      
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-sm text-gray-600"
        >
          <Link to="/" className="hover:text-[#0F6B4B] hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-gray-900">Experiences</span>
        </nav>

        
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="text-3xl font-bold text-gray-900 lg:text-4xl">
            Discover Experiences
          </h1>

          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-sm text-gray-600">
              Sort:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => {
                setCurrentPage(1)
                setSortBy(e.target.value)
              }}
              className="rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-800 outline-none focus:border-[#0F6B4B]"
            >
              <option value="relevant">Most relevant</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr]">
          
          <form
            onSubmit={handleApplyFilters}
            className="space-y-6 rounded-2xl bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Filters</h2>
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-semibold text-gray-500 hover:text-[#0F6B4B] hover:underline"
              >
                Reset
              </button>
            </div>

            
            <div>
              <h3 className="mb-3 text-sm font-bold text-gray-800">
                Categories
              </h3>
              <div className="space-y-2.5">
                {categoryOptions.map((category) => (
                  <label
                    key={category}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={draftCategories.includes(category)}
                      onChange={() =>
                        toggleCheckbox(
                          category,
                          draftCategories,
                          setDraftCategories
                        )
                      }
                      className="h-4 w-4 rounded accent-[#0F6B4B]"
                    />
                    <span>{category}</span>
                  </label>
                ))}
              </div>
            </div>

            
            <div>
              <label
                htmlFor="district-select"
                className="mb-2 block text-sm font-bold text-gray-800"
              >
                District
              </label>
              <select
                id="district-select"
                value={draftDistrict}
                onChange={(e) => setDraftDistrict(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#0F6B4B]"
              >
                {districtOptions.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>

           
            <div>
              <h3 className="mb-2 text-sm font-bold text-gray-800">
                Budget per person (RWF)
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  value={draftMinBudget}
                  onChange={(e) => setDraftMinBudget(e.target.value)}
                  placeholder="Min"
                  aria-label="Minimum budget"
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#0F6B4B]"
                />
                <input
                  type="number"
                  min={0}
                  value={draftMaxBudget}
                  onChange={(e) => setDraftMaxBudget(e.target.value)}
                  placeholder="Max"
                  aria-label="Maximum budget"
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#0F6B4B]"
                />
              </div>
            </div>

           
            <div>
              <h3 className="mb-3 text-sm font-bold text-gray-800">Language</h3>
              <div className="space-y-2.5">
                {languageOptions.map((lang) => (
                  <label
                    key={lang}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={draftLanguages.includes(lang)}
                      onChange={() =>
                        toggleCheckbox(lang, draftLanguages, setDraftLanguages)
                      }
                      className="h-4 w-4 rounded accent-[#0F6B4B]"
                    />
                    <span>{lang}</span>
                  </label>
                ))}
              </div>
            </div>

           
            <button
              type="submit"
              className="w-full rounded-xl bg-[#0F6B4B] py-3 text-sm font-bold text-white transition hover:opacity-90"
            >
              Apply Filters
            </button>
          </form>

                    
          <div>
            {isLoading ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((skeleton) => (
                  <div
                    key={skeleton}
                    className="h-80 animate-pulse rounded-2xl bg-gray-300/80"
                  />
                ))}
              </div>
            ) : error ? (
              <div className="rounded-2xl bg-red-50 p-6 text-red-700">
                {error}
              </div>
            ) : experiences.length === 0 ? (
              <div className="rounded-2xl bg-white p-10 text-center">
                <p className="text-lg font-semibold text-gray-800">
                  No experiences match your selected filters.
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Try clearing some filters or adjusting your budget range.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 rounded-xl bg-[#0F6B4B] px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
               
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {experiences.slice(0, 6).map((experience) => (
                    <Link
                      key={experience.id}
                      to={`/experiences/${experience.id}`}
                      className="block overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
                    >
                      <img
                        src={experience.image}
                        alt={experience.title}
                        className="h-48 w-full object-cover"
                      />
                      <div className="p-4">
                        <span className="inline-block rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-[#0F6B4B]">
                          {experience.category}
                        </span>
                        <h3 className="mt-2 text-lg font-bold text-gray-900">
                          {experience.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm text-gray-600">
                          {experience.description}
                        </p>
                        <p className="mt-3 text-xs text-gray-500">
                          📍 {experience.location}
                        </p>
                        <p className="mt-2 font-bold text-[#0F6B4B]">
                          From RWF {experience.price.toLocaleString()} per person
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                
                {totalPages > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((prev) => prev - 1)}
                      className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNumber = index + 1
                      const isCurrent = currentPage === pageNumber
                      return (
                        <button
                          key={pageNumber}
                          type="button"
                          onClick={() => setCurrentPage(pageNumber)}
                          className={`h-10 w-10 rounded-xl text-sm font-bold transition ${
                            isCurrent
                              ? 'bg-[#0F6B4B] text-white'
                              : 'bg-white text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          {pageNumber}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((prev) => prev + 1)}
                      className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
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

export default Experiences

  

