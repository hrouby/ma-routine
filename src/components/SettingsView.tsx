import { useRef, useState } from 'react';
import {
  Check,
  Download,
  Home,
  Palette,
  RotateCcw,
  Smartphone,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useSeasonTheme } from '../context/ThemeContext';
import { SEASON_THEME_LIST, type SeasonThemeId } from '../themes';
import type { DayOfWeek, DayThemesMap, RoutineTask } from '../types';

interface SettingsViewProps {
  tasks: RoutineTask[];
  dayThemes: DayThemesMap;
  seasonTheme: SeasonThemeId;
  seasonalAnimations: boolean;
  onChangeSeasonTheme: (id: SeasonThemeId) => void;
  onToggleSeasonalAnimations: (enabled: boolean) => void;
  onUpdateDayTheme: (day: DayOfWeek, theme: string) => void;
  onExportData: () => string;
  onImportData: (json: string) => { ok: boolean; error?: string };
  onResetDefaults: () => void;
  onShowToast: (msg: string) => void;
}

export function SettingsView({
  tasks,
  dayThemes,
  seasonTheme,
  seasonalAnimations,
  onChangeSeasonTheme,
  onToggleSeasonalAnimations,
  onUpdateDayTheme,
  onExportData,
  onImportData,
  onResetDefaults,
  onShowToast,
}: SettingsViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const { daysMeta } = useSeasonTheme();

  const lifestyleCount = tasks.filter((t) => t.category === 'lifestyle').length;
  const menageCount = tasks.filter((t) => t.category === 'menage').length;

  const handleDownloadBackup = () => {
    const json = onExportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const todayStr = new Date().toISOString().slice(0, 10);
    a.download = `ma-routine-sauvegarde-${todayStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Sauvegarde téléchargée !');
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportData(String(reader.result || ''));
      if (result.ok) {
        onShowToast('Sauvegarde restaurée avec succès !');
      } else {
        onShowToast(result.error || "Erreur lors de l'import.");
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Réglages</h1>
          <p className="page-subtitle">Personnalisation & sauvegarde locale</p>
        </div>
      </div>

      {/* Seasonal Theme Picker */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 6,
          }}
        >
          <Palette size={18} color="var(--accent)" />
          <h2 className="section-title" style={{ margin: 0 }}>
            Thème de saison
          </h2>
        </div>
        <p style={{ fontSize: 12.5, color: 'var(--ink-soft)', margin: '0 0 12px' }}>
          Changez l'ambiance de toute l'application selon la saison en 1 clic.
        </p>

        <div className="season-grid">
          {SEASON_THEME_LIST.map((item) => {
            const active = item.id === seasonTheme;
            return (
              <button
                key={item.id}
                type="button"
                className={`season-card ${active ? 'active' : ''}`}
                onClick={() => {
                  onChangeSeasonTheme(item.id);
                  onShowToast(`Thème ${item.emoji} ${item.name} activé !`);
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}
                >
                  <span style={{ fontWeight: 800, fontSize: 14 }}>
                    {item.emoji} {item.name}
                  </span>
                  {active && <Check size={15} strokeWidth={3} color="var(--accent-dark)" />}
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink-soft)', lineHeight: 1.3 }}>
                  {item.tagline}
                </div>
                <div className="season-swatches">
                  {item.previewColors.map((hex, i) => (
                    <span
                      key={i}
                      className="season-swatch"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 12,
            paddingTop: 11,
            borderTop: '1px solid var(--border)',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Sparkles size={15} color="var(--accent)" />
            <span style={{ fontSize: 13, fontWeight: 700 }}>
              Animations saisonnières (flocons, pétales…)
            </span>
          </div>
          <button
            type="button"
            className={`choice-chip ${seasonalAnimations ? 'active' : ''}`}
            style={{ padding: '5px 11px', fontSize: 12 }}
            onClick={() => onToggleSeasonalAnimations(!seasonalAnimations)}
          >
            {seasonalAnimations ? 'Activées' : 'Désactivées'}
          </button>
        </div>
      </div>

      {/* Summary stats */}
      <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, textAlign: 'center' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>
            {tasks.length}
          </div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-soft)' }}>
            Total tâches
          </div>
        </div>
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22,
              fontWeight: 600,
              color: 'var(--lifestyle-text)',
            }}
          >
            {lifestyleCount}
          </div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-soft)' }}>
            ✨ Lifestyle
          </div>
        </div>
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22,
              fontWeight: 600,
              color: 'var(--menage-text)',
            }}
          >
            {menageCount}
          </div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-soft)' }}>
            🫧 Ménage
          </div>
        </div>
      </div>

      {/* Daily Room Themes Editor */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 10,
          }}
        >
          <Home size={18} color="var(--menage)" />
          <h2 className="section-title" style={{ margin: 0 }}>
            Pièce / Thème par jour
          </h2>
        </div>
        <p style={{ fontSize: 12.5, color: 'var(--ink-soft)', margin: '0 0 12px' }}>
          Personnalisez la pièce associée à chaque jour de la semaine.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {daysMeta.map((day) => (
            <div
              key={day.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '92px 1fr',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  fontSize: 12.5,
                  fontWeight: 800,
                  color: day.textDark,
                  backgroundColor: day.softBg,
                  border: `1px solid ${day.border}`,
                  borderRadius: 10,
                  padding: '6px 10px',
                  textAlign: 'center',
                }}
              >
                {day.full}
              </span>
              <input
                type="text"
                className="text-input"
                style={{ height: 36, fontSize: 13.5 }}
                value={dayThemes[day.id] || ''}
                placeholder="Ex. Cuisine, Salon..."
                onChange={(e) => onUpdateDayTheme(day.id, e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="card">
        <h2 className="section-title" style={{ marginBottom: 6 }}>
          Sauvegarde sur votre appareil
        </h2>
        <p style={{ fontSize: 12.5, color: 'var(--ink-soft)', margin: '0 0 12px' }}>
          Vos routines et coches sont enregistrées 100% localement sur votre téléphone. Exportez un fichier JSON pour sauvegarder ou transférer sur un autre appareil.
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn-secondary" style={{ flex: 1 }} onClick={handleDownloadBackup}>
            <Download size={15} />
            Exporter (.json)
          </button>
          <button
            type="button"
            className="btn-secondary"
            style={{ flex: 1 }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} />
            Importer
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={handleFileImport}
          />
        </div>
      </div>

      {/* PWA Install Guide */}
      <div className="card" style={{ background: 'var(--surface-warm)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Smartphone size={18} color="var(--accent-dark)" />
          <h2 className="section-title" style={{ margin: 0 }}>
            Installer comme une vraie appli
          </h2>
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.55 }}>
          <p style={{ margin: '0 0 8px' }}>
            <strong>Sur iPhone (Safari) :</strong> touchez le bouton <em>Partager</em> (carré avec flèche vers le haut) en bas, puis choisissez <strong>« Sur l'écran d'accueil »</strong>.
          </p>
          <p style={{ margin: 0 }}>
            <strong>Sur Android (Chrome) :</strong> touchez les 3 points ⋮ en haut à droite, puis <strong>« Ajouter à l'écran d'accueil »</strong> ou <strong>« Installer l'application »</strong>.
          </p>
        </div>
      </div>

      {/* Reset defaults */}
      <div className="card">
        <h2 className="section-title" style={{ marginBottom: 6 }}>
          Réinitialiser le modèle papier
        </h2>
        <p style={{ fontSize: 12.5, color: 'var(--ink-soft)', margin: '0 0 12px' }}>
          Restaure la liste initiale complète issue de vos 4 fiches papier (efface les modifications actuelles).
        </p>
        <button
          type="button"
          className="btn-danger"
          style={{ width: '100%' }}
          onClick={() => {
            if (!confirmReset) {
              setConfirmReset(true);
            } else {
              onResetDefaults();
              setConfirmReset(false);
              onShowToast('Modèle papier restauré !');
            }
          }}
        >
          <RotateCcw size={15} />
          {confirmReset ? 'Touchez encore pour confirmer' : 'Réinitialiser toutes les tâches'}
        </button>
      </div>
    </div>
  );
}
