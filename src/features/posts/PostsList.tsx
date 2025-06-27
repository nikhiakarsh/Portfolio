import { Link } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';


function PostsList() {
    const posts = useAppSelector(state => state.posts)
    const renderedPosts = posts.map(post => (
        <article key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
        </article>
    ))  
    return (
        <div>
            <section className="posts-list">
                <h2>Posts</h2>
                {/* {renderedPosts} */}
                {
                    posts.map((item)=>{
                        return(
                            <div className="post_render">
                                <div className="post_checkbox"><input type='checkbox' /></div>
                                <div className="post_details">
                                    <h3><Link to={`/posts/${item.id}`}>{item.title}</Link></h3>
                                    <p>{item.content}</p>
                                </div>
                            </div>
                        )
                    })
                }
            </section>
        </div>
    )
}

export default PostsList