import { BarChart3, Coins, Leaf, Shield, Users } from 'lucide-react';
import { GAUGE_META } from '../data/simulationData.js';
import { formatDelta } from '../utils/simulationEngine.js';

const GAUGE_ICONS = {
  autonomy: Shield,
  budget: Coins,
  ecology: Leaf,
  inclusion: Users,
};

export default function GaugesPanel({ scores, lastDeltas = null }) {
  return (
    <section className="gauges-card" aria-labelledby="gauges-heading">
      <div className="gauges-card-header">
        <BarChart3 size={18} aria-hidden="true" />
        <h2 id="gauges-heading" style={{ margin: 0, fontSize: '1rem' }}>
          Vos indicateurs
        </h2>
      </div>

      <div className="gauges-list" aria-live="polite">
        {GAUGE_META.map((gauge) => {
          const Icon = GAUGE_ICONS[gauge.key] || Shield;
          const value = scores[gauge.key] ?? 50;
          const delta = lastDeltas ? lastDeltas[gauge.key] : null;
          const deltaClass =
            delta > 0
              ? 'delta-positive'
              : delta < 0
              ? 'delta-negative'
              : 'delta-neutral';

          return (
            <div key={gauge.key}>
              <div className="gauge-item-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Icon size={16} color={gauge.color} aria-hidden="true" />
                  <span>{gauge.label}</span>
                  {delta !== null && (
                    <span
                      className={`gauge-delta-pill ${deltaClass}`}
                      style={{ background: '#F2E8D2' }}
                    >
                      {formatDelta(delta)}
                    </span>
                  )}
                </span>
                <span>{value} / 100</span>
              </div>
              <div
                className="gauge-track"
                role="progressbar"
                aria-label={gauge.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={value}
              >
                <div
                  className="gauge-fill"
                  style={{
                    width: `${value}%`,
                    backgroundColor: gauge.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
