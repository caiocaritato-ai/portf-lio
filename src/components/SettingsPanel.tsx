import { useSettings, type MotionPref, type ThemePref } from '../lib/settings'
import { IconClose, IconGear, IconMonitor, IconMoon, IconMotion, IconSun } from './Icons'
import { Modal } from './Modal'

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string; Icon?: typeof IconSun }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="setting">
      <span className="setting__label">{label}</span>
      <div className="segmented" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            className={`segmented__opt${value === o.value ? ' is-on' : ''}`}
            onClick={() => onChange(o.value)}
          >
            {o.Icon && <o.Icon size={18} />}
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function SettingsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = useSettings()
  return (
    <Modal open={open} onClose={onClose} label="Configurações" className="settings">
      <div className="settings__head">
        <span className="settings__icon">
          <IconGear size={26} />
        </span>
        <div>
          <h2 className="settings__title">Configurações</h2>
          <p className="settings__sub">Preferências salvas neste navegador.</p>
        </div>
        <button type="button" className="round-btn round-btn--sm" onClick={onClose} aria-label="Fechar configurações">
          <IconClose size={18} />
        </button>
      </div>

      <Segmented<ThemePref>
        label="Tema"
        value={s.theme}
        onChange={(theme) => s.set({ theme })}
        options={[
          { value: 'light', label: 'Claro', Icon: IconSun },
          { value: 'dark', label: 'Grafite', Icon: IconMoon },
          { value: 'system', label: 'Sistema', Icon: IconMonitor },
        ]}
      />
      <Segmented<MotionPref>
        label="Animações"
        value={s.motion}
        onChange={(motion) => s.set({ motion })}
        options={[
          { value: 'full', label: 'Completas', Icon: IconMotion },
          { value: 'reduced', label: 'Reduzidas' },
          { value: 'system', label: 'Sistema', Icon: IconMonitor },
        ]}
      />
      <Segmented<'on' | 'off'>
        label="Ponteiro"
        value={s.pointer ? 'on' : 'off'}
        onChange={(v) => s.set({ pointer: v === 'on' })}
        options={[
          { value: 'on', label: 'Mão (estilo Wii)' },
          { value: 'off', label: 'Cursor padrão' },
        ]}
      />
      <Segmented<'on' | 'off'>
        label="Textura de fundo"
        value={s.texture ? 'on' : 'off'}
        onChange={(v) => s.set({ texture: v === 'on' })}
        options={[
          { value: 'on', label: 'Ligada' },
          { value: 'off', label: 'Desligada' },
        ]}
      />

      <div className="settings__keys">
        <span className="setting__label">Atalhos</span>
        <ul>
          <li>
            <kbd>←</kbd> <kbd>→</kbd> navegar pelos projetos
          </li>
          <li>
            <kbd>Enter</kbd> abrir o item selecionado
          </li>
          <li>
            <kbd>Esc</kbd> voltar / fechar
          </li>
        </ul>
      </div>
    </Modal>
  )
}
