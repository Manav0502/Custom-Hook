import { useEffect } from 'react'
import './App.css'
import Card from './Card'
import { useFetch } from './hooks/useFetch'

function App() {
  const url = "https://dogapi.dog/api-docs/v2/swagger.json";
  const { data, loading, error } = useFetch(url);

  if (loading) return <div className="loading">Loading API data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  const tags = data?.tags;
  if(tags.length === 0) return <div className="no-data">No tags available.</div>;
  return (
    <>
      <h1 className='title'>Photos</h1>
      <div className="card-container">
        <Card color="red" details={tags[Math.floor(Math.random() * 3)]?.description} />
        <Card color="blue" details={tags[Math.floor(Math.random() * 3)]?.description} />
        <Card color="green" details={tags[Math.floor(Math.random() * 3)]?.description} />
        <Card color="yellow" details={tags[Math.floor(Math.random() * 3)]?.description} />
        <Card color="orange" details={tags[Math.floor(Math.random() * 3)]?.description} />
        <Card color="purple" details={tags[Math.floor(Math.random() * 3)]?.description} />
        <Card color="pink" details={tags[Math.floor(Math.random() * 3)]?.description} />
        <Card color="brown" details={tags[Math.floor(Math.random() * 3)]?.description} />
        <Card color="gray" details={tags[Math.floor(Math.random() * 3)]?.description} />
      </div>
    </>
  )
}

export default App
