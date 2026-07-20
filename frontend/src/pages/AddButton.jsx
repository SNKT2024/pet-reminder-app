import { Plus } from "lucide-react";
import { useNavigate } from "react-router";

function AddButton() {
  const navigate = useNavigate();
  return (
    <>
      <button
        onClick={() => navigate("/add-reminder")}
        aria-label="Add Reminder"
        className="fixed bottom-20 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-white shadow-lg transition-all duration-200 ease-in-out "
      >
        <Plus size={28} absoluteStrokeWidth={2.5} />
      </button>
    </>
  );
}

export default AddButton;
