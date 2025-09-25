import { useState } from "react";
import api from "../../../lib/api"
import swal from 'sweetalert';

const useReview = () => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // create review
    const handleCreateReview = async (id: string | number) => {

        if (!rating || comment.trim() === "") {
            swal("Please provide both a rating and a comment.");
            return
        }
        setIsLoading(true);
        try {
            await api.post('/review/reviewcreate/', { rating, comment: comment.trim(), product: id })
            swal("Review Added Successfully")
            setIsOpen(false);
        } catch (error: any) {
            swal(error.response?.data?.[0] || "Failed to add review");
        } finally {
            setIsLoading(false);
        }
    }

    // fetch review
    const fetchReview = async (id: string | number) => {

        try {
            const res = await api.get(`/review/${id}/`)
            setRating(res.data.rating)
            setComment(res.data.comment)
        } catch (error: any) {
            swal(error.response?.data?.[0] || "Failed to fetch review");
        }
    }


    // update review
    const handleUpdateReview = async (id: string | number) => {

        if (!rating || comment.trim() === "") {
            swal("Please provide both a rating and a comment.");
            return
        }
        setIsLoading(true);
        try {
            await api.patch(`/review/${id}/`, { rating, comment: comment.trim(), product: id })
            swal("Review Update Successfully")
            setIsOpen(false);
        } catch (error: any) {
            swal(error.response?.data?.[0] || "Failed to update review");
        } finally {
            setIsLoading(false);
        }
    }


    return { rating, setRating, comment, setComment, handleCreateReview, isLoading, isOpen, setIsOpen, fetchReview, handleUpdateReview }
}

export default useReview