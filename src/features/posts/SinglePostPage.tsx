import { useParams } from "react-router-dom";
import { useAppSelector,useAppDispatch } from "../../app/hooks";
import { postEdit } from "./postSlice";

function SinglePostPage() {
    const postId = useParams();
    const dispatch = useAppDispatch()
    const post = useAppSelector(state => state.posts.find(post => post.id === postId.postId))
    if (!post) {
        return <section><h2>Chatsheet not found !!!</h2></section>
    }

    const handleSubmit = (e: React.FormEvent<AddPostFormElements>) => {
        e.preventDefault()
        const { elements } = e.currentTarget
        const id = postId.postId
        const title = elements.postTitle.value
        const content = elements.postContent.value

        const newPost: Post = {
            id,
            title,
            content
        }
        dispatch(postEdit(newPost))
        e.currentTarget.reset()
    }

    return (
        <div>
            {
                post && (
                    <div className='container'>
                        <div className=''>
                            <div className="">
                                <h2>Update chatsheet</h2>
                                <div className="">
                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                            <label className="form-label" htmlFor="postTitle">Question:</label>
                                            <input type="text" id="postTitle" className="form-control" placeholder="Enter title" defaultValue={post.title} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label" htmlFor="postContent">Answer</label>
                                            <textarea className="form-control" name="postContent" id="postContent" rows={2} defaultValue={post.content} required></textarea>
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label" htmlFor='uploadChatSheetImg'>Upload Image</label>
                                            <input className="form-control" id='uploadChatSheetImg' type='file' />
                                        </div>
                                        <div className="">
                                            <button className="btn btn-primary mb-3" type="submit">Update</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }

        </div>
    )
}

export default SinglePostPage