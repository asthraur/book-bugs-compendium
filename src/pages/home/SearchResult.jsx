import { Link } from 'react-router';

export function SearchResult({ searchResult, setSelectedResult }) {

    let bookCover = `https://covers.openlibrary.org/b/id/${searchResult.cover_i}-M.jpg`;

    const workId = searchResult.key.split('/works/').pop();

    return (
        <Link to={`/books/${workId}`}
            className='link-styles'
            onClick={() => {setSelectedResult(searchResult)}}
        >
            <div className="search-result">
                <img className="book-cover-overview"
                    src={bookCover}
                    alt='book cover' />
                <div className='search-result-info'>
                    <div className='info-link'>{searchResult.series_name}</div>
                    <div className='info-heading'>{searchResult.title}</div>
                    <div className='info-link'>{searchResult.author_name}</div>
                </div>
            </div>
        </Link>
    );
}