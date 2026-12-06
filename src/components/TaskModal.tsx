import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { FREQUENCY_LABELS, SUGGESTED_ZONES } from '../constants';
import type { Category, DayOfWeek, Frequency, RoutineTask } from '../types';
import type { NewTaskInput } from '../store/useRoutineStore';
import { toDateKey } from '../utils/dates';
import { QuickAssignBar } from './QuickAssignBar';

interface TaskModalProps {
  isOpen: boolean;
  editingTask: RoutineTask | null;
  defaultCategory?: Category;
  defaultFrequency?: Frequency;
  defaultDay?: DayOfWeek;
  defaultDateKey?: string;
  onClose: () => void;
  onSave: (input: NewTaskInput, existingId?: string) => void;
  onDelete?: (id: string) => void;
}

const FREQUENCIES: Frequency[] = ['daily', 'weekly', 'monthly', 'quarterly', 'once'];

export function TaskModal({
  isOpen,
  editingTask,
  defaultCategory = 'lifestyle',
  defaultFrequency = 'weekly',
  defaultDay = 1,
  defaultDateKey,
  onClose,
  onSave,
  onDelete,
}: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>(defaultCategory);
  const [frequency, setFrequency] = useState<Frequency>(defaultFrequency);
  const [zone, setZone] = useState('');
  const [daysOfWeek, setDaysOfWeek] = useState<DayOfWeek[]>([defaultDay]);
  const [dueDate, setDueDate] = useState(defaultDateKey || toDateKey(new Date()));
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmDelete(false);
    if (editingTask) {
      setTitle(editingTask.title);
      setCategory(editingTask.category);
      setFrequency(editingTask.frequency);
      setZone(editingTask.zone || '');
      setDaysOfWeek(editingTask.daysOfWeek ? [...editingTask.daysOfWeek] : [defaultDay]);
      setDueDate(editingTask.dueDate || defaultDateKey || toDateKey(new Date()));
    } else {
      setTitle('');
      setCategory(defaultCategory);
      setFrequency(defaultFrequency);
      setZone('');
      setDaysOfWeek([defaultDay]);
      setDueDate(defaultDateKey || toDateKey(new Date()));
    }
  }, [isOpen, editingTask, defaultCategory, defaultFrequency, defaultDay, defaultDateKey]);

  if (!isOpen) return null;

  const toggleDay = (d: DayOfWeek) => {
    setDaysOfWeek((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d].sort((a, b) => a - b)
    );
  };

  const canSave = title.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSave(
      {
        title: title.trim(),
        category,
        frequency,
        zone: zone.trim() || undefined,
        daysOfWeek: frequency === 'weekly' ? daysOfWeek : undefined,
        dueDate: frequency === 'once' ? dueDate : undefined,
      },
      editingTask?.id
    );
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-title">
          <span>{editingTask ? 'Modifier la tâche' : 'Nouvelle tâche'}</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fermer">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <label className="field-label" htmlFor="task-title-input">
              Nom de la tâche ou routine
            </label>
            <input
              id="task-title-input"
              type="text"
              className="text-input"
              placeholder="Ex. Courir 30min, Nettoyer le four..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="field-group">
            <span className="field-label">Catégorie</span>
            <div className="segment-row" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`segment-btn ${category === 'lifestyle' ? 'active lifestyle' : ''}`}
                onClick={() => setCategory('lifestyle')}
              >
                ✨ Lifestyle
              </button>
              <button
                type="button"
                className={`segment-btn ${category === 'menage' ? 'active menage' : ''}`}
                onClick={() => setCategory('menage')}
              >
                🫧 Ménage
              </button>
            </div>
          </div>

          <div className="field-group">
            <span className="field-label">Répétition</span>
            <div className="chip-grid">
              {FREQUENCIES.map((freq) => (
                <button
                  key={freq}
                  type="button"
                  className={`choice-chip ${frequency === freq ? 'active' : ''}`}
                  onClick={() => setFrequency(freq)}
                >
                  {FREQUENCY_LABELS[freq].label}
                </button>
              ))}
            </div>
          </div>

          {frequency === 'weekly' && (
            <div className="field-group">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <span className="field-label" style={{ margin: 0 }}>
                  Assigner aux jours de la semaine
                </span>
                <button
                  type="button"
                  style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent-dark)' }}
                  onClick={() =>
                    setDaysOfWeek(daysOfWeek.length === 7 ? [] : [1, 2, 3, 4, 5, 6, 7])
                  }
                >
                  {daysOfWeek.length === 7 ? 'Tout effacer' : 'Tous les jours'}
                </button>
              </div>
              <QuickAssignBar selectedDays={daysOfWeek} onToggleDay={toggleDay} size="lg" />
              {daysOfWeek.length === 0 && (
                <p style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '6px 0 0' }}>
                  Aucun jour sélectionné : la tâche restera dans la liste à assigner plus tard.
                </p>
              )}
            </div>
          )}

          {frequency === 'once' && (
            <div className="field-group">
              <label className="field-label" htmlFor="task-due-date">
                Pour quel jour ?
              </label>
              <input
                id="task-due-date"
                type="date"
                className="text-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          )}

          <div className="field-group">
            <label className="field-label" htmlFor="task-zone-input">
              Pièce / Zone (optionnel)
            </label>
            <input
              id="task-zone-input"
              type="text"
              className="text-input"
              placeholder="Ex. Cuisine, Salon, Voiture, Famille..."
              value={zone}
              onChange={(e) => setZone(e.target.value)}
            />
            <div className="chip-grid" style={{ marginTop: 8 }}>
              {SUGGESTED_ZONES.slice(0, 9).map((z) => (
                <button
                  key={z}
                  type="button"
                  className={`choice-chip ${zone === z ? 'active' : ''}`}
                  style={{ padding: '4px 9px', fontSize: 11.5 }}
                  onClick={() => setZone(zone === z ? '' : z)}
                >
                  {z}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
            {editingTask && onDelete && (
              <button
                type="button"
                className="btn-danger"
                onClick={() => {
                  if (!confirmDelete) {
                    setConfirmDelete(true);
                  } else {
                    onDelete(editingTask.id);
                    onClose();
                  }
                }}
              >
                <Trash2 size={16} />
                {confirmDelete ? 'Confirmer ?' : 'Supprimer'}
              </button>
            )}
            <button type="submit" className="btn-primary" disabled={!canSave}>
              {editingTask ? 'Enregistrer' : 'Ajouter la tâche'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
