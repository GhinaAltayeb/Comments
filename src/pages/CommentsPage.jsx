import React, { useEffect, useState } from 'react'

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import CommentCard from '@/components/CommentCard'
import { addNewComment, deleteComment, editComment, getAllComments } from '@/lib/Comments'

function CommentsPage() {
    const [actionStatus, setActionStatus] = useState({
        "fetch": { loading: false, error: "" },
        "add": { loading: false, error: "" },
        "delete": { loading: false, error: "" },
    });
    const [open, setOpen] = useState(false)
    const [deleteModal, setDeleteModal] = useState(false)
    const [edit, setEdit] = useState(false)
    const [comments, setComments] = useState([])
    const [comment, setComment] = useState({
        id: "",
        name: "",
        email: "",
        body: "",
    })

    useEffect(() => {
        getAllCommentsFun()
    }, [])


    const setActionLoading = (actionName, isLoading, error = "") => {
        setActionStatus((prev) => ({
            ...prev,
            [actionName]: {
                ...prev[actionName],
                loading: isLoading,
                error,
            },
        }))
    }
    
    // get all comments
    const getAllCommentsFun = async () => {
        setActionLoading("fetch", true)
        try {
            const response = await getAllComments()
            if (response.status === 200) {
                setComments(response.data)
                setActionLoading("fetch", false)
            }
        }
        catch (err) {
            setActionLoading("fetch", false, err.response)
        }
    }

    // add / edit new comment 
    const addCommentFun = async (e) => {
        e.preventDefault()
        setActionLoading("add", true)
        try {
            let response
            response = edit ? await editComment(comment.id, comment) : await addNewComment(comment)
            console.log(response.data)
            if (response.status === 201 || response.status === 200) {
                if (edit) {
                    setComments(prev =>
                        prev.map(item =>
                            item.id === comment.id ? { ...item, ...comment } : item
                        )
                    )
                }
                else {
                    setComments(prev => [{ ...comment, id: response.data.id }, ...prev])
                }
                setOpen(false)
                setComment({ id: "", name: "", email: "", body: "" })
                setActionLoading("add", false)
            }
        }
        catch (err) {
            setActionLoading("add", false, err.response)
        }
    }

    // delete comment function
    const deleteCommentFun = async () => {
        setActionLoading("delete", true)
        try {
            const response = await deleteComment(comment.i)
            console.log(response.data)
            if (response.status === 201 || response.status === 200) {
                setComments(prev =>
                    prev.filter(item =>
                        item.id !== comment.id
                    )
                )
                setDeleteModal(false)
                setComment({ id: "", name: "", email: "", body: "" })
                setActionLoading("delete", false)
            }
        }
        catch (err) {
            setActionLoading("delete", false, err.response)
        }
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setComment((prev) => (({
            ...prev,
            [name]: value
        })))
    }

    return (
        <div className='px-5 py-3 flex flex-col gap-3'>
            <div className='flex items-center justify-between'>
                <h1 className='text-[30px]'>Comments List:</h1>
                <Dialog open={open} onOpenChange={setOpen}>
                    <form>
                        <DialogTrigger asChild>
                            <button
                                className='bg-blue-950 text-white'
                                onClick={() => setEdit(false)}
                            >
                                Add new Comment
                            </button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>
                                    {edit ? "Edit comment " : "Add new comment"}
                                </DialogTitle>
                            </DialogHeader>
                            {actionStatus.add.error && (
                                <span className='text-danger text-center text-[12px]'>{actionStatus.add.error}</span>
                            )}
                            <div className='flex flex-col gap-2'>
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    name='name'
                                    id='name'
                                    value={comment.name}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className='flex flex-col gap-2'>
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    name='email'
                                    id='email'
                                    value={comment.email}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className='flex flex-col gap-2'>
                                <label htmlFor="body">Body</label>
                                <textarea
                                    name="body"
                                    id="body"
                                    value={comment.body}
                                    onChange={handleInputChange}
                                ></textarea>
                            </div>

                            <DialogFooter>
                                <DialogClose asChild>
                                    <button >Cancel</button>
                                </DialogClose>
                                <button
                                    type="submit"
                                    onClick={addCommentFun}
                                    disabled={actionStatus.add.loading}
                                    className='bg-[#36b25c] text-white disabled:bg-[#36b25c]/50 disabled:cursor-auto'
                                >
                                    Save changes
                                </button>
                            </DialogFooter>
                        </DialogContent>
                    </form>
                </Dialog>
            </div>

            {deleteModal && (
                <Dialog open={deleteModal} onOpenChange={setDeleteModal}>
                    <DialogTrigger asChild>
                        <button
                            className='bg-blue-950 text-white hidden'
                        >
                            Delete comment
                        </button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>
                                Delete Comment
                            </DialogTitle>
                        </DialogHeader>

                        {actionStatus.add.error && (
                            <span className='text-danger text-center text-[12px]'>{actionStatus.delete.error}</span>
                        )}

                        <DialogDescription>
                            Are you sure you want to delete this comment "{comment.body}"
                        </DialogDescription>

                        <DialogFooter>
                            <DialogClose asChild>
                                <button >Cancel</button>
                            </DialogClose>
                            <button
                                type="submit"
                                onClick={deleteCommentFun}
                                disabled={actionStatus.delete.loading}
                                className='bg-[#36b25c] text-white disabled:bg-[#36b25c]/50 disabled:cursor-auto'
                            >
                                confirm
                            </button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}

            {actionStatus.fetch.loading && (
                <h1 className='text-center text-large'>Loading</h1>
            )}

            {actionStatus.fetch.error && (
                <h1 className='text-center text-danger text-[30]'>{actionStatus.fetch.error}</h1>
            )}

            {!actionStatus.fetch.loading && actionStatus.fetch.error === "" &&
                <>
                    <div className='grid grid-cols-3 gap-4'>
                        {comments?.map((comment, index) => (
                            <CommentCard
                                key={index}
                                comment={comment}
                                onclick={() => {
                                    setEdit(true)
                                    setComment(comment)
                                    setOpen(true)
                                }}
                                onDelete={() => {
                                    setDeleteModal(true)
                                    setComment(comment)
                                }}
                            />
                        ))}
                    </div>
                </>
            }
        </div>
    )
}

export default CommentsPage