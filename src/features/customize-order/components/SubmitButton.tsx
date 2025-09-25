
const SubmitButton = ({ loading }: { loading: boolean }) => {
  return (
    <button
      type="submit"
      disabled={loading}
      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center justify-center"
    >
      {loading ? "Submitting..." : "Submit Order"}
    </button>
  );
};

export default SubmitButton;
