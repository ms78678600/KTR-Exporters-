type PaginationProps = {
    isLoading: boolean;
    next: string | null;
    previous: string | null;
    getPurchase: (url: string) => void;
};

const Pagination = ({ isLoading, next, previous, getPurchase }: PaginationProps) => {
    return (
        <div className="flex justify-center gap-4 mt-4">
            <button
                onClick={() => previous && getPurchase(previous)}
                disabled={!previous || isLoading}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
                Previous
            </button>

            <button
                onClick={() => next && getPurchase(next)}
                disabled={!next || isLoading}
                className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;