import { IoStar, IoStarOutline } from "react-icons/io5"
import RatingModal from "./RatingModal"
import { useState } from "react";
import useReview from "../hooks/useReview";
import previewImg from '../../../../public/assets/previewImg.webp'

const Products = ({ item }: any) => {
    const [isEdit, setIsEdit] = useState(false)
    const { rating, setRating, comment, setComment, handleCreateReview, isLoading, isOpen, setIsOpen, fetchReview, handleUpdateReview } = useReview()

    const handleSubmit = () => {        
        handleCreateReview(item?.variant_detail?.id)
        setIsEdit(false);
    }
    const handleEdit = () => {
        setIsEdit(true)
        fetchReview(item?.variant_detail?.id)
    }

    const handleUpdate = () => {
        handleUpdateReview(item?.variant_detail?.id)
        setIsEdit(false);
    }

    return (
        <>
            <div
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-4 shadow-[3px_5px_5px_rgb(0,0,0,0.1),inset_2px_3px_2px_rgb(0,0,0,0.1)] rounded-lg p-3 last:border-b-0"
            >
                <img
                    src={
                        item?.variant_detail?.images?.[0]?.image
                            ? `${item?.variant_detail?.images?.[0]?.image}`
                            : previewImg
                    }
                    alt={item.product_name}
                    className="w-20 h-20 object-cover rounded-md"
                />

                <div className="flex flex-col">
                    <p className="font-semibold">{item?.product_name}</p>
                    <p className="text-gray-600">
                        {item?.variant_detail?.wholesale_price}
                    </p>
                    <div className="flex gap-2 text-yellow-500">
                        {Array(5)
                            .fill(0)
                            .map((_, i) =>
                                i < rating ? (
                                    <IoStar key={i} size={24} />
                                ) : (
                                    <IoStarOutline key={i} size={24} />
                                )
                            )}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {
                isOpen && (
                    <RatingModal
                        isOpen={isEdit}
                        setIsEdit={setIsEdit}
                        setComment={setComment}
                        comment={comment}
                        isLoading={isLoading}
                        handleSubmit={handleSubmit}
                        handleEdit={handleEdit}
                        handleUpdate={handleUpdate}
                        rating={rating}
                        setRating={setRating}
                        setIsOpen={setIsOpen}
                    />
                )
            }

        </>
    )
}

export default Products