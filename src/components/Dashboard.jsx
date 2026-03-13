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

  useEffect(() => {
    fetchJobSites()
  }, [])

  const fetchJobSites = async () => {
    const response = await axios.get(`${API}/job-sites`, { headers })
    setJobSites(response.data)
  }

  const createJobSite = async () => {
    await axios.post(`${API}/job-sites`, {
      name: newSiteName,
      location: newSiteLocation,
      status: 'active'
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
    await axios.post(`${API}/job-sites/${selectedSite.id}/tasks`, {
      title: newTaskTitle,
      status: 'not_started'
    }, { headers })
    setNewTaskTitle('')
    selectSite(selectedSite)
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>SiteSync Dashboard</h1>

      <div style={{ marginBottom: '30px' }}>
        <h2>Job Sites</h2>
        <input
          placeholder="Site name"
          value={newSiteName}
          onChange={e => setNewSiteName(e.target.value)}
          style={{ marginRight: '10px', padding: '8px' }}
        />
        <input
          placeholder="Location"
          value={newSiteLocation}
          onChange={e => setNewSiteLocation(e.target.value)}
          style={{ marginRight: '10px', padding: '8px' }}
        />
        <button onClick={createJobSite} style={{ padding: '8px 16px' }}>Add Site</button>

        <ul>
          {jobSites.map(site => (
            <li key={site.id} onClick={() => selectSite(site)}
              style={{ cursor: 'pointer', padding: '8px', marginTop: '8px' }}>
              {site.name} — {site.location} ({site.status})
            </li>
          ))}
        </ul>
      </div>

      {selectedSite && (
        <div>
          <h2>Tasks for {selectedSite.name}</h2>
          <input
            placeholder="Task title"
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            style={{ marginRight: '10px', padding: '8px' }}
          />
          <button onClick={createTask} style={{ padding: '8px 16px' }}>Add Task</button>

          <ul>
            {tasks.map(task => (
              <li key={task.id} style={{ padding: '8px', marginTop: '8px' }}>
                {task.title} — {task.status}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default Dashboard