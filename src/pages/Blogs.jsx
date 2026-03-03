import posts from "../lib/Posts"
import { Link } from "react-router-dom"

function Blogs() {

    return (
        <div>
            List of blogs
            <ul>
                {posts.map(post => 
                    
                    <Link key={post.slug} to={"/blog/" + post.slug}>
                        <li>{post.title}</li>
                    </Link>
                )}
            </ul>
        </div>
    )
}

export default Blogs