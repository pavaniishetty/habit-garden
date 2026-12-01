import Button from '../common/Button';
import Modal from '../common/Modal';
import './DeleteConfirmModal.css';

/**
 * Confirmation dialog before permanently deleting a habit.
 */
function DeleteConfirmModal({ habit, isOpen, onClose, onConfirm }) {
  if (!habit) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Habit">
      <div className="delete-confirm">
        <p className="delete-confirm__text">
          Are you sure you want to delete{' '}
          <strong className="delete-confirm__name">{habit.name}</strong>? This
          will remove it from your habit list.
        </p>
        <div className="delete-confirm__actions">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="md"
            onClick={() => onConfirm(habit.id)}
          >
            Delete Habit
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default DeleteConfirmModal;
