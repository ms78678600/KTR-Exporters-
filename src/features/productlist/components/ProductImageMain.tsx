import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { placeholder } from "../../products/components/ProductCard";

interface Props {
  images: string[];
  selectedIndex: number;
  onPrev: () => void;
  onNext: () => void;
}



const ProductImageMain: React.FC<Props> = ({ images, selectedIndex, onPrev, onNext }) => {
  const src = images[selectedIndex] || images[0] || placeholder;


  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = placeholder;
  };

  return (
    <div className="relative md:w-2/5">
      <img
        src={src}
        alt={`product image ${selectedIndex + 1}`}
        onError={handleImageError}
        className="w-full h-[450px] object-cover rounded-xl shadow-md"
      />
      {images.length > 1 && (
        <>
          <button
            onClick={onPrev}
            aria-label="Previous Image"
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full shadow"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={onNext}
            aria-label="Next Image"
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full shadow"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}
    </div>
  );
};

export default ProductImageMain;
