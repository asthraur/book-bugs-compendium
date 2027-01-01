import { useParams } from 'react-router';
import BookCover from '../../assets/example-book.png'
import { SearchBar } from '../../components/SearchBar';
import { Sidebar } from '../../components/Sidebar';
import './BookDetailsPage.css'
import { useEffect, useState } from 'react';
import axios from 'axios';

export function BookDetailsPage({ selectedResult }) {

    const { workId } = useParams();

    const [work, setWork] = useState(null);
    const [series, setSeries] = useState(null);
    const [genres, setGenres] = useState([]);

    const [coverImg, setCoverImg] = useState(BookCover);

    useEffect(() => {
        const fetchWork = async () => {
            const response = await axios(`https://openlibrary.org/works/${workId}.json`);
            setWork(response.data);
        }
        fetchWork();

    }, [work, workId])

    useEffect(() => {
        if (selectedResult.cover_i) {
            setCoverImg(`https://covers.openlibrary.org/b/id/${selectedResult.cover_i}-L.jpg`)
        }
    }, [selectedResult])

    useEffect(() => {

        const currentGenres = [];
        const fetchGenres = async () => {
            for (let i = 0; i < work.genres.length; i++) {
                setTimeout(async () => {
                    const response = await axios(`https://openlibrary.org${work.genres[i].key}.json`);
                    currentGenres.push(response.data)
                    setGenres(currentGenres);
                }, 1000 * i)
            }
        }

        fetchGenres();
    }, [work])




    console.log(work);

    function toggleGenre() {
        const currentGenres = [];
        const fetchGenres = async () => {
            for (let i = 0; i < work.genres.length; i++) {
                setTimeout(async () => {
                    const response = await axios(`https://openlibrary.org${work.genres[i].key}.json`);
                    currentGenres.push(response.data)
                    setGenres(currentGenres);
                    console.log(genres)
                }, 1000 * i)
            }
        }

        fetchGenres();
    }

    function toggleSeries() {
        const fetchSeries = async () => {
            const seriesId = work.series[0].series.key;
            const response = await axios(`https://openlibrary.org${seriesId}/seeds.json`);
            setSeries(response.data);
            console.log("series");
        }

        fetchSeries();
    }

    return (
        <div className="page-container">
            <Sidebar />
            <div className='page-content-container'>
                {work &&
                    <div className='book-details-container'>
                        <img className="book-cover-focus" src={coverImg} />
                        <div className='details-text'>
                            <div className='details-title'>{work.title}</div>
                            <div className='details-author'>{selectedResult.author_name}</div>
                            <div className='normal-text'>{work.description.value ? work.description.value : work.description}
                            </div>
                            <div>
                                <button
                                    className='toggle-button'
                                    onClick={toggleGenre}
                                >Genre ⏷</button>
                                <div className='info-tags-container-focus'>
                                    {genres && genres.map((genre => {
                                        return (
                                            <div className='info-tag'>{genre.name}</div>
                                        );
                                    }))}
                                </div>
                            </div>
                            <div>
                                <button
                                    className='toggle-button'
                                    onClick={toggleSeries}
                                >Other Books from this series ⏷</button>
                                <div
                                    className='other-books-container'
                                >
                                    {series && series.entries.map((entry) => {
                                        const cover = entry.picture.url.replace('-S', '-M');
                                        return (
                                            <img className='book-cover-overview' src={`${cover}`} />
                                        );
                                    })}
                                </div>
                            </div>
                            <div className='details-subheading'>Details</div>
                            <div className='normal-text'>421 Pages</div>
                        </div>
                    </div>
                }
            </div>
        </div>
    );
}