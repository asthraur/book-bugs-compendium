import { Sidebar } from "../../components/Sidebar";
import PlaceholderImg from "../../assets/example-book.png"
import './AuthorPage.css'

export function AuthorsPage(){
    return(
        <div className="page-container">
            <Sidebar />
            <div className="page-content-container">
                <div className="author-container">
                    <div className="author-text">
                        <div className="details-title">Jane Austen</div>
                        <div className="normal-text">
                            Jane Austen was an English writer. Although Austen was widely read in her lifetime, 
                            she published her works anonymously. The most urgent preoccupations of her bright, 
                            young heroines are courtship and marriage. Austen herself never married. 
                            Her best-known books include Pride and Prejudice (1813) and Emma (1816). 
                            Virginia Woolf called Austen "the most perfect artist among women".
                        </div>
                    </div>
                    <img className="author-img" src={PlaceholderImg}/>
                </div>
            </div>
        </div>
    );
}