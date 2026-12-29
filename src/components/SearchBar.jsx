import './SearchBar.css'

export function SearchBar({ searchTerm, setSearchTerm, setSearchResults }) {

    const handleKeyEvent = (event) => {
        const searchString = searchTerm.replace(" ", "+");
        if (event.key === "Enter") {

            const url = `https://openlibrary.org/search.json?q=${searchString}&limit=20&offset=0`;

            fetch(url)
                .then(response => response.json())
                .then(data => {
                    setSearchResults(data);
                    console.log(data)
                })
                .catch(error => console.log('Error: ', error))
        }
    }

    return (
        <div className="searchbar">
            <input
                className="search-text-input"
                placeholder="Search the Compendium"
                onChange={(event) => { setSearchTerm(event.target.value) }}
                value={searchTerm}
                onKeyDown={handleKeyEvent}
            />
            <button
                className="search-button"
            >Search</button>
        </div>
    );
}