import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

type Language = 'EN' | 'FR' | 'RW'

function Navbar() {
    const [language, setLanguage] = useState<Language>('EN')
    const { pathname } = useLocation()

   
    const isExperiencesActive = pathname.startsWith('/experiences')

    return (
       <nav className="sticky top-0 z-50 grid grid-cols-1 items-center justify-items-center gap-3 border-b border-gray-200 bg-white px-4 py-4 lg:grid-cols-[1fr_auto_1fr] lg:px-10">

            <Link to="/" className="text-2xl font-bold text-green-800 lg:justify-self-start">
                TEMBEA
            </Link>

            <ul className="flex flex-wrap justify-center gap-8">
                <li>
                    <Link to="/#explore" className="hover:text-green-800">
                        Explore Rwanda
                    </Link>
                </li>
                <li>
                    <Link to="/#guides" className="hover:text-green-800">
                        Find a guide
                    </Link>
                </li>
                <li>
                    <Link
                        to="/experiences"
                        className={
                            isExperiencesActive
                                ? "font-bold text-green-800 underline underline-offset-4"
                                : "hover:text-green-800"
                        }
                    >
                        Experiences
                    </Link>
                </li>
            </ul>

            <div className="flex items-center gap-4 lg:justify-self-end">
                <select
                    className="cursor-pointer bg-transparent"
                    value={language}
                    onChange={(event) => setLanguage(event.target.value as Language)}
                    aria-label="Choose language"
                >
                    <option value="EN">EN</option>
                    <option value="FR">FR</option>
                    <option value="RW">RW</option>
                </select>
                <Link
                    to="/become-provider"
                    className="rounded-lg bg-green-800 px-4 py-2 text-white hover:bg-green-900"
                >
                    Become a provider
                </Link>
            </div>
        </nav>
    )
}

export default Navbar
