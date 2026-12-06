import { useEffect, useMemo, useState } from 'react';
import {
  ConsistencyStats,
  DailyHistoryList,
  DeleteConfirmModal,
  EmptyHabitsState,
  FeedbackBanner,
  HabitCard,
  HabitFormModal,
  PageContainer,
  ProgressSummary,
  WeeklyActivityCalendar,
  WelcomeBanner,
} from '../components';
import { HABIT_CATEGORIES, STORAGE_KEYS } from '../constants/habits';
import {
  createHabitId,
  formatDisplayDate,
  getGreeting,
  getMotivationalMessage,
  getTodayKey,
  loadFromStorage,
  saveToStorage,
} from '../utils/habitHelpers';
import { calculateHabitStats } from '../utils/streakHelpers';
import './MyGardenPage.css';

function loadInitialHabits() {
  const stored = loadFromStorage(STORAGE_KEYS.HABITS, []);
  return Array.isArray(stored) ? stored : [];
}

function loadInitialCompletions() {
  const stored = loadFromStorage(STORAGE_KEYS.COMPLETIONS, {});
  return stored && typeof stored === 'object' && !Array.isArray(stored)
    ? stored
    : {};
}

/**
 * Functional habit-tracking dashboard for the My Garden section.
 */
function MyGardenPage() {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [habits, setHabits] = useState(loadInitialHabits);
  const [completionsByDate, setCompletionsByDate] = useState(
    loadInitialCompletions
  );
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [deletingHabit, setDeletingHabit] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const todayKey = getTodayKey(currentDate);
  const greeting = getGreeting(currentDate);
  const displayDate = formatDisplayDate(currentDate);

  // Persist habits and daily completion records to localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.HABITS, habits);
  }, [habits]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.COMPLETIONS, completionsByDate);
  }, [completionsByDate]);

  // Auto-dismiss feedback notifications after 4 seconds
  useEffect(() => {
    if (!feedback) return undefined;
    const timer = window.setTimeout(() => {
      setFeedback(null);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  // Keep currentDate synced across midnight or greeting transitions while tab stays open
  useEffect(() => {
    const syncCurrentDate = () => {
      const now = new Date();
      setCurrentDate((prev) => {
        if (
          getTodayKey(now) !== getTodayKey(prev) ||
          getGreeting(now) !== getGreeting(prev)
        ) {
          return now;
        }
        return prev;
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncCurrentDate();
      }
    };

    window.addEventListener('focus', syncCurrentDate);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const intervalId = window.setInterval(syncCurrentDate, 60 * 1000);

    return () => {
      window.removeEventListener('focus', syncCurrentDate);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.clearInterval(intervalId);
    };
  }, []);

  const completedIdsSet = useMemo(() => {
    const ids = completionsByDate[todayKey];
    return new Set(Array.isArray(ids) ? ids : []);
  }, [completionsByDate, todayKey]);

  const totalHabits = habits.length;
  const completedCount = useMemo(
    () => habits.filter((habit) => completedIdsSet.has(habit.id)).length,
    [habits, completedIdsSet]
  );
  const remainingCount = Math.max(0, totalHabits - completedCount);
  const completionPercent =
    totalHabits === 0 ? 0 : Math.round((completedCount / totalHabits) * 100);

  const motivationalMessage = getMotivationalMessage(
    totalHabits,
    completionPercent
  );

  const filteredHabits = useMemo(() => {
    if (selectedCategory === 'All') return habits;
    return habits.filter((habit) => habit.category === selectedCategory);
  }, [habits, selectedCategory]);

  const habitStatsById = useMemo(() => {
    const statsMap = {};
    for (const habit of habits) {
      statsMap[habit.id] = calculateHabitStats(
        habit,
        completionsByDate,
        currentDate
      );
    }
    return statsMap;
  }, [habits, completionsByDate, currentDate]);

  const showFeedback = (type, message) => {
    setFeedback({ type, message });
  };

  const handleOpenAddModal = () => {
    setEditingHabit(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (habit) => {
    setEditingHabit(habit);
    setIsFormOpen(true);
  };

  const handleCloseFormModal = () => {
    setIsFormOpen(false);
    setEditingHabit(null);
  };

  const handleSaveHabit = ({ name, description, category }) => {
    if (!name.trim()) {
      showFeedback('error', 'Habit name cannot be empty.');
      return;
    }

    if (editingHabit) {
      const updatedHabits = habits.map((habit) =>
        habit.id === editingHabit.id
          ? { ...habit, name, description, category }
          : habit
      );
      setHabits(updatedHabits);
      const saved = saveToStorage(STORAGE_KEYS.HABITS, updatedHabits);
      showFeedback(
        saved ? 'success' : 'error',
        saved
          ? `Updated "${name}".`
          : 'Updated in view, but could not save to browser storage.'
      );
    } else {
      const newHabit = {
        id: createHabitId(),
        name,
        description,
        category,
        createdAt: new Date().toISOString(),
      };
      const updatedHabits = [newHabit, ...habits];
      setHabits(updatedHabits);
      const saved = saveToStorage(STORAGE_KEYS.HABITS, updatedHabits);
      showFeedback(
        saved ? 'success' : 'error',
        saved
          ? `Added "${name}" to your garden.`
          : 'Added in view, but could not save to browser storage.'
      );
    }

    handleCloseFormModal();
  };

  const handleToggleHabit = (habitId) => {
    const targetHabit = habits.find((item) => item.id === habitId);
    if (!targetHabit) {
      showFeedback('error', 'Could not find the selected habit.');
      return;
    }

    const currentCompleted = Array.isArray(completionsByDate[todayKey])
      ? completionsByDate[todayKey]
      : [];
    const wasCompleted = currentCompleted.includes(habitId);

    const nextCompletedForToday = wasCompleted
      ? currentCompleted.filter((id) => id !== habitId)
      : Array.from(new Set([...currentCompleted, habitId]));

    const nextCompletions = {
      ...completionsByDate,
      [todayKey]: nextCompletedForToday,
    };

    setCompletionsByDate(nextCompletions);
    const saved = saveToStorage(STORAGE_KEYS.COMPLETIONS, nextCompletions);

    if (!saved) {
      showFeedback('error', 'Could not save completion status to browser storage.');
      return;
    }

    showFeedback(
      'success',
      wasCompleted
        ? `Marked "${targetHabit.name}" as incomplete.`
        : `Completed "${targetHabit.name}" for today!`
    );
  };

  const handleConfirmDelete = (habitId) => {
    const targetHabit = habits.find((item) => item.id === habitId);
    const updatedHabits = habits.filter((item) => item.id !== habitId);

    const updatedCompletions = Object.fromEntries(
      Object.entries(completionsByDate).map(([dateKey, ids]) => [
        dateKey,
        Array.isArray(ids) ? ids.filter((id) => id !== habitId) : [],
      ])
    );

    setHabits(updatedHabits);
    setCompletionsByDate(updatedCompletions);
    setDeletingHabit(null);

    const savedHabits = saveToStorage(STORAGE_KEYS.HABITS, updatedHabits);
    const savedCompletions = saveToStorage(
      STORAGE_KEYS.COMPLETIONS,
      updatedCompletions
    );

    if (savedHabits && savedCompletions) {
      showFeedback(
        'success',
        `Deleted "${targetHabit?.name ?? 'habit'}".`
      );
    } else {
      showFeedback(
        'error',
        'Habit removed from view, but browser storage could not be updated.'
      );
    }
  };

  return (
    <div className="garden-page">
      <PageContainer className="garden-page__container">
        <WelcomeBanner
          greeting={greeting}
          displayDate={displayDate}
          motivationalMessage={motivationalMessage}
          onAddHabit={handleOpenAddModal}
        />

        <FeedbackBanner
          feedback={feedback}
          onDismiss={() => setFeedback(null)}
        />

        <ProgressSummary
          totalHabits={totalHabits}
          completedCount={completedCount}
          remainingCount={remainingCount}
          completionPercent={completionPercent}
        />

        <WeeklyActivityCalendar
          habits={habits}
          completionsByDate={completionsByDate}
          currentDate={currentDate}
        />

        <ConsistencyStats
          habits={habits}
          completionsByDate={completionsByDate}
          habitStatsById={habitStatsById}
          currentDate={currentDate}
        />

        <DailyHistoryList
          habits={habits}
          completionsByDate={completionsByDate}
          currentDate={currentDate}
        />

        <section className="garden-habits" aria-labelledby="habits-list-heading">
          <div className="garden-habits__header">
            <div>
              <h2 id="habits-list-heading" className="garden-habits__title">
                Today&apos;s Habits
              </h2>
              <p className="garden-habits__subtitle">
                Check off habits as you complete them today, or filter by
                category.
              </p>
            </div>

            {habits.length > 0 && (
              <div
                className="garden-habits__filters"
                role="group"
                aria-label="Filter habits by category"
              >
                {['All', ...HABIT_CATEGORIES].map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      className={`garden-filter-pill ${
                        isActive ? 'garden-filter-pill--active' : ''
                      }`}
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isActive}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {filteredHabits.length === 0 ? (
            <EmptyHabitsState
              hasAnyHabits={habits.length > 0}
              selectedCategory={selectedCategory}
              onAddHabit={handleOpenAddModal}
              onResetFilter={() => setSelectedCategory('All')}
            />
          ) : (
            <div className="garden-habits__grid">
              {filteredHabits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  isCompleted={completedIdsSet.has(habit.id)}
                  stats={habitStatsById[habit.id]}
                  onToggle={handleToggleHabit}
                  onEdit={handleOpenEditModal}
                  onDelete={(item) => setDeletingHabit(item)}
                />
              ))}
            </div>
          )}
        </section>
      </PageContainer>

      {isFormOpen && (
        <HabitFormModal
          key={editingHabit?.id ?? 'new'}
          isOpen={isFormOpen}
          onClose={handleCloseFormModal}
          onSave={handleSaveHabit}
          initialHabit={editingHabit}
        />
      )}

      {deletingHabit && (
        <DeleteConfirmModal
          habit={deletingHabit}
          isOpen={Boolean(deletingHabit)}
          onClose={() => setDeletingHabit(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}

export default MyGardenPage;
