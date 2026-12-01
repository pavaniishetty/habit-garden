import { useState } from 'react';
import { HABIT_CATEGORIES } from '../../constants/habits';
import Button from '../common/Button';
import Modal from '../common/Modal';
import './HabitFormModal.css';

/**
 * Modal form for creating or editing a habit.
 * Mount with a key (e.g., editingHabit?.id ?? 'new') so initial values reset cleanly.
 */
function HabitFormModal({ isOpen, onClose, onSave, initialHabit = null }) {
  const isEditing = Boolean(initialHabit);

  const [name, setName] = useState(initialHabit?.name ?? '');
  const [description, setDescription] = useState(
    initialHabit?.description ?? ''
  );
  const [category, setCategory] = useState(
    initialHabit?.category ?? HABIT_CATEGORIES[0]
  );
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Please enter a habit name.');
      return;
    }

    onSave({
      name: trimmedName,
      description: description.trim(),
      category,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Habit' : 'Add New Habit'}
    >
      <form className="habit-form" onSubmit={handleSubmit} noValidate>
        <div className="habit-form__field">
          <label htmlFor="habit-name" className="habit-form__label">
            Habit Name <span className="habit-form__required">*</span>
          </label>
          <input
            id="habit-name"
            type="text"
            className={`habit-form__input ${
              error ? 'habit-form__input--error' : ''
            }`}
            placeholder="e.g., Morning 15-minute walk"
            value={name}
            maxLength={60}
            autoFocus
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError('');
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'habit-name-error' : undefined}
          />
          {error && (
            <p id="habit-name-error" className="habit-form__error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="habit-form__field">
          <label htmlFor="habit-category" className="habit-form__label">
            Category
          </label>
          <select
            id="habit-category"
            className="habit-form__select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {HABIT_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="habit-form__field">
          <label htmlFor="habit-description" className="habit-form__label">
            Description <span className="habit-form__optional">(optional)</span>
          </label>
          <textarea
            id="habit-description"
            className="habit-form__textarea"
            rows="3"
            placeholder="Add a brief note or target (e.g., Step outside right after breakfast)"
            value={description}
            maxLength={160}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <div className="habit-form__actions">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md">
            {isEditing ? 'Save Changes' : 'Add Habit'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default HabitFormModal;
