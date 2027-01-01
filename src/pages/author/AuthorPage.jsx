import { Sidebar } from "../../components/Sidebar";
import PlaceholderImg from "../../assets/example-book.png"
import './AuthorPage.css'
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

export function AuthorsPage() {

    const { authorId } = useParams();
    const [author, setAuthor] = useState(null);


    useEffect(() => {
        const fetchAuthor = async () => {
            const response = await axios.get(`https://openlibrary.org/authors/${authorId}.json`);
            setAuthor(response.data);
        }

        fetchAuthor();
    })

    return (
        
        <div className="page-container">
            

            <Sidebar />
            <div className="page-content-container">
                <div className="author-container">
                    <div className="author-text">
                        <div className="details-title">{author && author.name}</div>
                        <div className="normal-text">{author && author.bio}</div>
                    </div>
                    <img className="author-img" src={author && `https://covers.openlibrary.org/a/id/${author.photos[0]}-M.jpg`}/>
                </div>
            </div>
        </div>

    );
}