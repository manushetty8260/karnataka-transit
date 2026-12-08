import { useEffect, useState } from 'react'
import {
  BusFront,
  CalendarDays,
  MapPin,
  Navigation,
  Search,
  TicketCheck,
  UserRound,
} from 'lucide-react'

const API_URL = 'https://karnataka-transit-api.onrender.com/api'

function App() {
  const [from, setFrom] = useState('Bengaluru')
  const [to, setTo] = useState('Mysuru')
  const [mode, setMode] = useState<'city' | 'intercity' | 'all'>('intercity')
  const [apiStatus, setApiStatus] = useState('Checking API')
  const [districts, setDistricts] = useState<Array<{ id: number; name: string; code: string }>>([])
  const [stops, setStops] = useState<Array<{ id: number; name: string; city: string }>>([])
  const [operators, setOperators] = useState<Array<{ id: number; name: string; operator_type: string }>>([])

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(() => setApiStatus('API connected'))
      .catch(() => setApiStatus('API unavailable'))

    Promise.all([
      fetch(`${API_URL}/v1/districts`).then((response) => response.json()),
      fetch(`${API_URL}/v1/stops`).then((response) => response.json()),
      fetch(`${API_URL}/v1/operators`).then((response) => response.json()),
    ]).then(([districtData, stopData, operatorData]) => {
      setDistricts(districtData.items ?? [])
      setStops(stopData.items ?? [])
      setOperators(operatorData.items ?? [])
    }).catch(() => {
      setDistricts([])
      setStops([])
      setOperators([])
    })
  }, [])

  const swapLocations = () => {
    setFrom(to)
    setTo(from)
  }

  return (
    <div className="min-h-screen bg-[#f4f7f5] text-[#10263d]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#071b33] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <a className="flex items-center gap-3" href="#">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-[#16a36f]">
              <BusFront size={22} strokeWidth={2.2} />
            </span>
            <div>
              <div className="text-sm font-bold uppercase tracking-[0.08em]">Karnataka</div>
              <div className="text-xs text-white/70">Transit</div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm md:flex">
            <a className="text-white" href="#search">Search</a>
            <a className="text-white/70 hover:text-white" href="#routes">Routes</a>
            <a className="text-white/70 hover:text-white" href="#map">Map</a>
            <a className="text-white/70 hover:text-white" href="#tickets">My tickets</a>
          </nav>

          <button className="grid h-10 w-10 place-items-center rounded-md border border-white/15" aria-label="Open account">
            <UserRound size={19} />
          </button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#071b33] text-white">
          <div className="absolute inset-0 opacity-20 pattern-grid" />
          <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pb-28 sm:pt-20">
            <div className="max-w-2xl">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#72d9ae]">
                <span className="h-2 w-2 rounded-full bg-[#72d9ae]" />
                Karnataka bus network
              </p>
              <h1 className="max-w-xl text-4xl font-bold leading-[1.05] sm:text-6xl">
                Where will you travel next?
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
                Search verified bus services across Karnataka in one place.
              </p>
            </div>

            <div id="search" className="mt-10 max-w-5xl rounded-lg border border-white/10 bg-white p-3 shadow-2xl shadow-black/20 sm:p-4">
              <div className="grid grid-cols-3 border-b border-[#dde6e1] sm:max-w-md">
                {([
                  ['city', 'City bus'],
                  ['intercity', 'Intercity'],
                  ['all', 'All buses'],
                ] as const).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setMode(value)}
                    className={`border-b-2 px-2 py-3 text-xs font-bold transition sm:px-4 sm:text-sm ${
                      mode === value
                        ? 'border-[#16a36f] text-[#08744b]'
                        : 'border-transparent text-[#718078]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-3 grid gap-2 md:grid-cols-[1fr_48px_1fr_170px_56px]">
                <label className="search-field">
                  <MapPin size={19} />
                  <span>
                    <small>FROM</small>
                    <input value={from} onChange={(event) => setFrom(event.target.value)} aria-label="From location" />
                  </span>
                </label>

                <button type="button" onClick={swapLocations} className="swap-button" aria-label="Swap locations">
                  <Navigation size={18} />
                </button>

                <label className="search-field">
                  <MapPin size={19} />
                  <span>
                    <small>TO</small>
                    <input value={to} onChange={(event) => setTo(event.target.value)} aria-label="To location" />
                  </span>
                </label>

                <label className="search-field">
                  <CalendarDays size={19} />
                  <span>
                    <small>TRAVEL DATE</small>
                    <input type="date" defaultValue="2026-12-09" aria-label="Travel date" />
                  </span>
                </label>

                <button type="button" className="grid h-14 min-w-14 place-items-center rounded-md bg-[#e24a35] text-white shadow-lg shadow-[#e24a35]/20" aria-label="Search buses">
                  <Search size={21} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: MapPin, title: 'Explore Karnataka', text: 'Districts, cities, villages and bus terminals.' },
              { icon: TicketCheck, title: 'Plan your journey', text: 'Compare direct and connecting bus journeys.' },
              { icon: Navigation, title: 'Live status', text: 'Available only when an authorized GPS feed exists.' },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="flex gap-4 border-l-2 border-[#16a36f] bg-white px-5 py-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[#edf7f2] text-[#08744b]">
                  <Icon size={21} />
                </span>
                <div>
                  <h2 className="font-bold">{title}</h2>
                  <p className="mt-1 text-sm leading-6 text-[#66756e]">{text}</p>
                </div>
              </article>
            ))}
          </div>

          <div id="routes" className="mt-10 border-t border-[#dbe5df] pt-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#08744b]">Phase 2 directory</p>
                <h2 className="mt-1 text-xl font-bold">Explore Karnataka bus data</h2>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-md border border-[#d3dfd8] bg-white px-3 py-2">SAMPLE data</span>
                <span className="rounded-md border border-[#d3dfd8] bg-white px-3 py-2">LIVE TRACKING NOT AVAILABLE</span>
                <span className="rounded-md border border-[#d3dfd8] bg-white px-3 py-2">{apiStatus}</span>
              </div>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              <article className="border border-[#dbe5df] bg-white p-5">
                <p className="directory-label">DISTRICTS</p>
                <div className="mt-3 space-y-2">
                  {districts.map((district) => (
                    <button key={district.id} type="button" className="directory-row">
                      <span>{district.name}</span>
                      <small>{district.code}</small>
                    </button>
                  ))}
                  {districts.length === 0 && <p className="directory-empty">No sample districts available.</p>}
                </div>
              </article>

              <article className="border border-[#dbe5df] bg-white p-5">
                <p className="directory-label">SAMPLE BUS STOPS</p>
                <div className="mt-3 space-y-2">
                  {stops.map((stop) => (
                    <button key={stop.id} type="button" className="directory-row">
                      <span>{stop.name}</span>
                      <small>{stop.city}</small>
                    </button>
                  ))}
                  {stops.length === 0 && <p className="directory-empty">No sample stops available.</p>}
                </div>
              </article>

              <article className="border border-[#dbe5df] bg-white p-5">
                <p className="directory-label">OPERATORS</p>
                <div className="mt-3 space-y-2">
                  {operators.map((operator) => (
                    <button key={operator.id} type="button" className="directory-row">
                      <span>{operator.name}</span>
                      <small>{operator.operator_type}</small>
                    </button>
                  ))}
                  {operators.length === 0 && <p className="directory-empty">No sample operators available.</p>}
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
