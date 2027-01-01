import { Link } from "react-router";

export function AuthorLink({authorId, authorName}) {

    console.log(authorName);
    return (
        <Link to={`/authors/${authorId}`}>
            <div className='details-author'>{authorName}</div>
        </Link>
    );
}