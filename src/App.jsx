import { useState, useEffect } from 'react'
import './App.css'
import Card from './Card'

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    useFetch();
  }, [])

  async function useFetch() {
    const api = "https://dogapi.dog/api-docs/v2/swagger.json";
    
    setLoading(true);
    setError(null);

    try {
      let res = await fetch(api);
      
      if (!res.ok) {
        throw new Error(`Failed to fetch: ${res.status}`);
      }


      let result = await res.json();
      setData(result.tags || []); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading">Loading API data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <>
      <h1 className='title'>Photos</h1>
      <div className="card-container">
        <Card color="red" details={data[Math.floor(Math.random() * 3)]?.description} />
        <Card color="blue" details={data[Math.floor(Math.random() * 3)]?.description} />
        <Card color="green" details={data[Math.floor(Math.random() * 3)]?.description} />
        <Card color="yellow" details={data[Math.floor(Math.random() * 3)]?.description} />
        <Card color="orange" details={data[Math.floor(Math.random() * 3)]?.description} />
        <Card color="purple" details={data[Math.floor(Math.random() * 3)]?.description} />
        <Card color="pink" details={data[Math.floor(Math.random() * 3)]?.description} />
        <Card color="brown" details={data[Math.floor(Math.random() * 3)]?.description} />
        <Card color="gray" details={data[Math.floor(Math.random() * 3)]?.description} />
      </div>
    </>
  )
}

export default App
