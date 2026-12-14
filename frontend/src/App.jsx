
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const [buildings, setBuildings] = useState([])
  const [readings, setReadings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const menuItems = [
    'Dashboard',
    'Buildings',
    'Meters',
    'Readings',
    'CSV Import',
    'Analytics',
    'Targets & Actions',
    'Reports'
  ]

  useEffect(() => {
    async function fetchData() {
      try {
        const [buildingsResponse, readingsResponse] = await Promise.all([
          fetch('http://localhost:3000/buildings'),
          fetch('http://localhost:3000/readings')
        ])

        if (!buildingsResponse.ok || !readingsResponse.ok) {
          throw new Error('Data could not be loaded.')
        }

        const buildingsData = await buildingsResponse.json()
        const readingsData = await readingsResponse.json()

        setBuildings(buildingsData)
        setReadings(readingsData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const totalMeters = buildings.reduce(
    (total, building) => total + (building.meters?.length || 0),
    0
  )

  function formatDate(date) {
    return new Date(date).toLocaleDateString('en-GB', {
      month: 'short',
      year: 'numeric'
    })
  }

  function renderContent() {
    if (loading) {
      return <section className="panel"><p>Loading data...</p></section>
    }

    if (error) {
      return (
        <section className="panel">
          <h3>Connection Error</h3>
          <p>{error}</p>
          <p>Make sure the backend server is running on port 3000.</p>
        </section>
      )
    }

    switch (activePage) {
      case 'Dashboard':
        return (
          <>
            <section className="stats">
              <div className="stat-card">
                <span>Total Buildings</span>
                <h2>{buildings.length}</h2>
                <p>Registered buildings</p>
              </div>

              <div className="stat-card">
                <span>Active Meters</span>
                <h2>{totalMeters}</h2>
                <p>Water, electricity and waste</p>
              </div>

              <div className="stat-card">
                <span>Total Readings</span>
                <h2>{readings.length}</h2>
                <p>Recorded measurements</p>
              </div>

              <div className="stat-card">
                <span>Active Targets</span>
                <h2>—</h2>
                <p>Not configured yet</p>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel consumption">
                <h3>Consumption Overview</h3>
                <p>Latest recorded measurements</p>

                {readings.length === 0 ? (
                  <p>No readings available yet.</p>
                ) : (
                  <div className="reading-list">
                    {readings.slice(0, 5).map((reading) => (
                      <div className="alert-item" key={reading.id}>
                        <strong>{reading.meter?.name || 'Meter'}</strong>
                        <p>
                          {reading.value} {reading.meter?.unit || ''}
                        </p>
                        <span>{formatDate(reading.period)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="panel alerts">
                <h3>System Information</h3>

                <div className="alert-item">
                  <strong>Buildings</strong>
                  <p>{buildings.length} registered buildings</p>
                </div>

                <div className="alert-item">
                  <strong>Meters</strong>
                  <p>{totalMeters} registered meters</p>
                </div>

                <div className="alert-item">
                  <strong>Data Integrity</strong>
                  <p>Missing readings are not treated as zero.</p>
                </div>
              </div>
            </section>
          </>
        )

      case 'Buildings':
        return (
          <section className="panel">
            <h3>Buildings Management</h3>
            <p>Manage and monitor your registered buildings.</p>

            {buildings.length === 0 ? (
              <p>No buildings registered.</p>
            ) : (
              buildings.map((building) => (
                <div className="alert-item" key={building.id}>
                  <strong>{building.name}</strong>
                  <p>{building.address || 'No address provided'}</p>
                  <span>
                    {building.meters?.length || 0} meters
                  </span>
                </div>
              ))
            )}
          </section>
        )

      case 'Meters':
        return (
          <section className="panel">
            <h3>Meters Management</h3>
            <p>Manage electricity, water and waste meters.</p>

            {buildings.flatMap((building) =>
              (building.meters || []).map((meter) => (
                <div className="alert-item" key={meter.id}>
                  <strong>{meter.name}</strong>
                  <p>{meter.code} — {meter.utilityType}</p>
                  <span>
                    {meter.unit} | {building.name}
                  </span>
                </div>
              ))
            )}

            {totalMeters === 0 && <p>No meters registered.</p>}
          </section>
        )

      case 'Readings':
        return (
          <section className="panel">
            <h3>Meter Readings</h3>
            <p>View recorded meter consumption readings.</p>

            {readings.length === 0 ? (
              <p>No readings recorded yet.</p>
            ) : (
              readings.map((reading) => (
                <div className="alert-item" key={reading.id}>
                  <strong>
                    {reading.meter?.name || 'Unknown meter'}
                  </strong>
                  <p>
                    {reading.value} {reading.meter?.unit || ''}
                  </p>
                  <span>
                    {formatDate(reading.period)} | {reading.source}
                  </span>
                  <p>
                    {reading.meter?.building?.name || 'Unknown building'}
                  </p>
                </div>
              ))
            )}
          </section>
        )

      case 'CSV Import':
        return (
          <section className="panel">
            <h3>CSV Import</h3>
            <p>CSV import functionality is not configured yet.</p>
          </section>
        )

      case 'Analytics':
        return (
          <section className="panel">
            <h3>Analytics</h3>
            <p>Consumption analytics will be available here.</p>
          </section>
        )

      case 'Targets & Actions':
        return (
          <section className="panel">
            <h3>Targets & Actions</h3>
            <p>Sustainability targets are not configured yet.</p>
          </section>
        )

      case 'Reports':
        return (
          <section className="panel">
            <h3>Reports</h3>
            <p>Reporting functionality is not configured yet.</p>
          </section>
        )

      default:
        return <h2>Page not found</h2>
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">METER ROOM</h2>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => (
            <a
              key={item}
              href="#"
              className={activePage === item ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault()
                setActivePage(item)
              }}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          Sustainability Management
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Welcome to Meter Room Management System</p>
          </div>

          <div className="user">
            <div className="avatar">A</div>
            <span>Admin</span>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  )
}

export default App
