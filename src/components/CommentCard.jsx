import React from 'react'
import { RiEditFill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";

function CommentCard({ comment, onclick, onDelete }) {
    return (
        <div className='comment-div' >
            <div className='flex flex-col gap-2'>
                <h4>Name: <span>{comment.name}</span></h4>
                <h4>Email: <span>{comment.email}</span></h4>
                <h4>Body: <span>{comment.body}</span></h4>
            </div>
            <div className='flex gap-3'>
                <button className='p-0!' title='delete' onClick={onDelete}><MdDelete size={20} fill='red' /></button>
                <button className='p-0!' title='edit' onClick={onclick}><RiEditFill size={20} fill='#0b65d9' /></button>
            </div>
        </div>
    )
}

export default CommentCard