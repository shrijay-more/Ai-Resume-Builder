import './Dashboard.css'
import useAuth from '../../context/useAuth.js'
function Dashboard(){
  const {user} = useAuth()
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {user?.fullName}</p>
    </div>
  )
}

export default Dashboard