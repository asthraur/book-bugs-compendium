import { Route, Routes } from 'react-router'
import { useState } from 'react'
import './App.css'
import { Homepage } from './pages/home/Homepage'
import { BookDetailsPage } from './pages/book/BookDetailsPage'
import { AuthorsPage } from './pages/author/AuthorPage'


function App() {

  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  const [selectedResult, setSelectedResult] = useState(null);
  

  return (
    <Routes>
      <Route path='/' element={
        <Homepage 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchResults={searchResults}
          setSearchResults={setSearchResults}
          setSelectedResult={setSelectedResult}
        />}
      />
      <Route path='/books/:workId' element={
        <BookDetailsPage 
          selectedResult={selectedResult}
        />} 
      />
      <Route path='/authors/:authorId' element={
        <AuthorsPage /> } 
     />
    </Routes>
  )
}

export default App
