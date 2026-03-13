import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'https://sitesync-wrjy.onrender.com'

function Dashboard({ token }) {
  const [jobSites, setJobSites] = useState([])
  const [newSiteName, setNewSiteName] = useState('')
  const [newSiteLocation, setNewSiteLocation] = useState('')
  const [selectedSite, setSelectedSite] = useState(null)
  const [tasks, setTasks] = useState([])
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => { fetchJobSites() }, [])

  const fetchJobSites = async () => {
    const response = await axios.get(`${API}/job-sites`, { headers })
    setJobSites(response.data)
  }

  const createJobSite = async () => {
    if (!newSiteName || !newSiteLocation) return
    await axios.post(`${API}/job-sites`, {
      name: newSiteName, location: newSiteLocation, status: 'active'
    }, { headers })
    setNewSiteName('')
    setNewSiteLocation('')
    fetchJobSites()
  }

  const selectSite = async (site) => {
    setSelectedSite(site)
    const response = await axios.get(`${API}/job-sites/${site.id}/tasks`, { headers })
    setTasks(response.data)
  }

  const createTask = async () => {
    if (!newTaskTitle) return
    await axios.post(`${API}/job-sites/${selectedSite.id}/tasks`, {
      title: newTaskTitle, status: 'not_started'
    }, { headers })
    setNewTaskTitle('')
    selectSite(selectedSite)
  }

  const updateTaskStatus = async (task, status) => {
    await axios.put(`${API}/job-sites/${selectedSite.id}/tasks/${task.id}`, {
      title: task.title, description: task.description, status
    }, { headers })
    selectSite(selectedSite)
  }

  const statusColor = (status) => {
    if (status === 'completed') return '#22c55e'
    if (status === 'in_progress') return '#f97316'
    return '#666666'
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a' }}>

      {/* Header */}
      <div style={{
        borderBottom: '1px solid #2a2a2a',
        padding: '16px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#111'
      }}>
        <h1 style={{ fontSize: '2rem', color: '#e5e5e5' }}>
          SITE<span style={{ color: '#f97316' }}>SYNC</span>
        </h1>
        <div style={{
          fontFamily: 'IBM Plex Mono, monospace',
          fontSize: '0.7rem',
          color: '#666',
          letterSpacing: '0.2em'
        }}>
          FIELD MANAGEMENT SYSTEM
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', minHeight: 'calc(100vh - 65px)' }}>

        {/* Left Panel - Job Sites */}
        <div style={{ borderRight: '1px solid #2a2a2a', padding: '32px' }}>
          <div style={{
            fontFamily: 'IBM Plex Mono, monospace',
            fontSize: '0.7rem',
            color: '#f97316',
            letterSpacing: '0.3em',
            marginBottom: '24px'
          }}>
            // ACTIVE JOB SITES
          </div>

          <div style={{ marginBottom: '24px' }}>
            <input
              placeholder="SITE NAME"
              value={newSiteName}
              onChange={e => setNewSiteName(e.target.value)}
              style={{ display: 'block', width: '100%', marginBottom: '8px' }}
            />
            <input
              placeholder="LOCATION"
              value={newSiteLocation}
              onChange={e => setNewSiteLocation(e.target.value)}
              style={{ display: 'block', width: '100%', marginBottom: '8px' }}
            />
            <button
              onClick={createJobSite}
              style={{
                width: '100%',
                padding: '12px',
                background: '#f97316',
                color: '#0a0a0a',
                fontWeight: '600'
              }}
            >
              + ADD SITE
            </button>
          </div>

          <div>
            {jobSites.length === 0 && (
              <div style={{
                fontFamily: 'IBM Plex Mono, monospace',
                fontSize: '0.8rem',
                color: '#333',
                padding: '24px 0'
              }}>
                NO ACTIVE SITES
              </div>
            )}
            {jobSites.map(site => (
              <div
                key={site.id}
                onClick={() => selectSite(site)}
                style={{
                  padding: '16px',
                  marginBottom: '8px',
                  background: selectedSite?.id === site.id ? '#1a1a1a' : 'transparent',
                  border: `1px solid ${selectedSite?.id === site.id ? '#f97316' : '#2a2a2a'}`,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ fontWeight: '600', marginBottom: '4px' }}>{site.name}</div>
                <div style={{
                  fontFamily: 'IBM Plex Mono, monospace',
                  fontSize: '0.75rem',
                  color: '#666'
                }}>
                  {site.location}
                </div>
                <div style={{
                  display: 'inline-block',
                  marginTop: '8px',
                  padding: '2px 8px',
                  background: '#1a1a1a',
                  border: '1px solid #2a2a2a',
                  fontFamily: 'IBM Plex Mono, monospace',
                  fontSize: '0.65rem',
                  color: '#f97316',
                  letterSpacing: '0.1em'
                }}>
                  {site.status.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Tasks */}
        <div style={{ padding: '32px' }}>
          {!selectedSite ? (
            <div style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: '0.8rem',
              color: '#333',
              letterSpacing: '0.2em'
            }}>
              SELECT A SITE TO VIEW TASKS
            </div>
          ) : (
            <>
              <div style={{
                fontFamily: 'IBM Plex Mono, monospace',
                fontSize: '0.7rem',
                color: '#f97316',
                letterSpacing: '0.3em',
                marginBottom: '8px'
              }}>
                // TASKS
              </div>
              <h2 style={{ fontSize: '2rem', marginBottom: '24px', color: '#e5e5e5' }}>
                {selectedSite.name.toUpperCase()}
              </h2>

              <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                <input
                  placeholder="TASK TITLE"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button
                  onClick={createTask}
                  style={{
                    padding: '10px 20px',
                    background: '#f97316',
                    color: '#0a0a0a',
                    fontWeight: '600'
                  }}
                >
                  + ADD
                </button>
              </div>

              <div>
                {tasks.length === 0 && (
                  <div style={{
                    fontFamily: 'IBM Plex Mono, monospace',
                    fontSize: '0.8rem',
                    color: '#333',
                    padding: '24px 0'
                  }}>
                    NO TASKS ASSIGNED
                  </div>
                )}
                {tasks.map(task => (
                  <div key={task.id} style={{
                    padding: '16px',
                    marginBottom: '8px',
                    background: '#111',
                    border: '1px solid #2a2a2a',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontWeight: '500' }}>{task.title}</div>
                      <div style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: statusColor(task.status)
                      }} />
                    </div>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                      {['not_started', 'in_progress', 'completed'].map(s => (
                        <button
                          key={s}
                          onClick={() => updateTaskStatus(task, s)}
                          style={{
                            padding: '4px 10px',
                            background: task.status === s ? '#1a1a1a' : 'transparent',
                            color: task.status === s ? '#f97316' : '#444',
                            border: `1px solid ${task.status === s ? '#f97316' : '#2a2a2a'}`,
                            fontSize: '0.65rem'
                          }}
                        >
                          {s.replace('_', ' ').toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard