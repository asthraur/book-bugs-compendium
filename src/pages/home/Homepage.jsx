import { Sidebar } from '../../components/Sidebar';
import './Homepage.css'
import { SearchBar } from '../../components/SearchBar';
import { SearchResults } from './SearchResults';
import { SearchResult } from './SearchResult';

export function Homepage({searchTerm, setSearchTerm, searchResults, setSearchResults, setSelectedResult}) {
    return (
        <div className='page-container'>
            <Sidebar />
            <div className="page-content-container">
                <SearchBar 
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    setSearchResults={setSearchResults}
                />
                <SearchResults 
                    searchResults={searchResults}   
                    setSelectedResult={setSelectedResult} 
                />
            </div>
        </div>
    );

}