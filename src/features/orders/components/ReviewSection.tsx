import { FaStar } from "react-icons/fa";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";

type Props = {
  review: string;
  setReview: (val: string) => void;
  rating: number;
  setRating: (val: number) => void;
  onSubmit: () => void;
  loading: boolean;
  reviewMessage: string | null;
};

export const ReviewSection: React.FC<Props> = ({
  review,
  setReview,
  rating,
  setRating,
  onSubmit,
  loading,
  reviewMessage,
}) => (
  <Card>
    <CardHeader>
      <CardTitle>Rate this product</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="flex gap-1 text-yellow-400 mb-3">
        {[...Array(5)].map((_, i) => {
          const starNumber = i + 1;
          return (
            <FaStar
              key={i}
              className={`cursor-pointer ${
                starNumber <= rating ? "text-yellow-400" : "text-gray-300"
              }`}
              onClick={() => setRating(starNumber)}
            />
          );
        })}
      </div>
      <div className="flex">
        <input
          className="border px-3 py-2 w-full rounded-l-md focus:outline-none"
          placeholder="Add your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          disabled={loading}
        />
        <Button size="sm" onClick={onSubmit} disabled={loading} className="rounded-l-none h-[42px] text-white">
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </div>
      {reviewMessage && <p className="mt-2 text-sm text-blue-600">{reviewMessage}</p>}
    </CardContent>
  </Card>
);
