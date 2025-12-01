import { Plus, Save } from "lucide-react";
import Button from "./Button";

const ActionButtons = ({
  onSave,
  onSaveAndAddAnother,
  onDelete,
  showDelete = true,
}) => {
  // We use size="md" and className="flex-1" to replicate the original layout and size
  return (
    <div className="flex flex-col sm:flex-row gap-4 pt-6">
      {/* SAVE - Using 'info' variant (Blue) */}
      <Button
        variant="info"
        size="md"
        onClick={onSave}
        className="flex-1"
        icon={<Save size={20} />}
      >
        SAVE
      </Button>

      {/* Save and add another - Using 'success' variant (Green) */}
      <Button
        variant="success"
        size="md"
        onClick={onSaveAndAddAnother}
        className="flex-1"
        icon={<Plus size={20} />}
      >
        Save and add another
      </Button>

      {/* Delete - Using 'danger' variant (Red) */}
      {showDelete && (
        <Button
          variant="danger"
          size="md"
          onClick={onDelete}
          className="sm:w-auto" // Let the button size naturally on desktop
        >
          Delete
        </Button>
      )}
    </div>
  );
};

export default ActionButtons;
