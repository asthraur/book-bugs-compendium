import { SearchResult } from "./SearchResult";

export function SearchResults({ searchResults, setSelectedResult}) {
    return (
        <div className='search-results-container'>

            {searchResults && searchResults.docs.map((searchResult) => {
                return (
                    <SearchResult 
                        key={searchResult.key}
                        searchResult={searchResult}
                        setSelectedResult={setSelectedResult}
                    />
                );
            })}

        </div>
    );
}