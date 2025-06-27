import React from 'react';
import { useAppDispatch } from '../../app/hooks';
import { nanoid } from '@reduxjs/toolkit';
import { type Post, postAdded } from './postSlice';

interface AddPostFormFields extends HTMLFormControlsCollection {
    postTitle: HTMLInputElement
    postContent: HTMLTextAreaElement
}
interface AddPostFormElements extends HTMLFormElement {
    readonly elements: AddPostFormFields
}

export const AddPostForm = () => {
    const dispatch = useAppDispatch()

    const handleSubmit = (e: React.FormEvent<AddPostFormElements>) => {
        e.preventDefault()
        const { elements } = e.currentTarget
        const title = elements.postTitle.value
        const content = elements.postContent.value

        const newPost: Post = {
            id: nanoid(),
            title,
            content
        }
        dispatch(postAdded(newPost))
        e.currentTarget.reset()
    }

    return (
        <div className='container'>
            <div className=''>
                <div className="">
                        <h2>Create a new chatsheet</h2>
                        <div className="">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="postTitle">Question:</label>
                                    <input type="text" id="postTitle" className="form-control" placeholder="Enter title" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="postContent">Answer</label>
                                    <textarea className="form-control" name="postContent" id="postContent" rows={2} defaultValue="" required></textarea>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label" htmlFor='uploadChatSheetImg'>Upload Image</label>
                                    <input className="form-control" id='uploadChatSheetImg' type='file' />
                                </div>
                                <div className="">
                                    <button className="btn btn-primary mb-3" type="submit">Save Post</button>
                                </div>
                            </form>
                        </div>
                    </div>
            </div>
        </div>
    )
}