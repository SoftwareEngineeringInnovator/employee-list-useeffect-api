import { useEffect, useState } from 'react'
import './App.css'
import HomePage from './components/HomePage'
import Form from './components/Form'
import { randomPhoto } from './utils/helper'

function App() {
  // This state will hold our formatted employee objects.
  const [employees, setEmployees] = useState([])

  useEffect(() => {
    // This function requests the employee information from DummyJSON.
    async function getEmployees() {
      try {
        const response = await fetch('https://dummyjson.com/users?limit=5')

        // Throw an error when the API request is unsuccessful.
        if (!response.ok) {
          throw new Error('The employee data could not be loaded.')
        }

        // API response to JSON
        const data = await response.json()

        // API employee format
        const formattedEmployees = data.users.map((user) => {
          return {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            title: user.company.title,
            phone: user.phone,
            email: user.email,
            headshot: randomPhoto(),
          }
        })

        // Store employee information
        setEmployees(formattedEmployees)
      } catch (error) {
        console.error('Error loading employees:', error)
      }
    }

    getEmployees()
  }, [])

  return (
    <div className="app">
      <HomePage employees={employees} />
      <Form setEmployees={setEmployees} />
    </div>
  )
}

export default App