import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { leaderboardData, getModelAverages } from '../data/paperData';
import './Leaderboard.css';

type SortKey = 'model' | 'f1Score' | 'precision' | 'tokens' | 'cost';
type SortOrder = 'asc' | 'desc';

export const Leaderboard: React.FC = () => {
  const [selectedBenchmark, setSelectedBenchmark] = useState<string>('average');
  const [sortKey, setSortKey] = useState<SortKey>('f1Score');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const benchmarks = ['average', ...Array.from(new Set(leaderboardData.map(d => d.benchmark)))];

  const displayData = useMemo(() => {
    if (selectedBenchmark === 'average') {
      return getModelAverages().map(avg => ({
        model: avg.model,
        benchmark: 'Average',
        f1Score: avg.avgF1,
        precision: avg.avgPrecision,
        tokens: avg.avgTokens,
        cost: avg.avgCost,
        responseLength: 0,
        sentences: 0,
        claims: 0,
        support: 0,
        preVerify: 0,
      }));
    } else {
      return leaderboardData.filter(d => d.benchmark === selectedBenchmark);
    }
  }, [selectedBenchmark]);

  const sortedData = useMemo(() => {
    const sorted = [...displayData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      
      const diff = (aVal as number) - (bVal as number);
      return sortOrder === 'asc' ? diff : -diff;
    });
    return sorted;
  }, [displayData, sortKey, sortOrder]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  const getRankBadgeClass = (index: number) => {
    if (index === 0) return 'rank-badge gold';
    if (index === 1) return 'rank-badge silver';
    if (index === 2) return 'rank-badge bronze';
    return 'rank-badge';
  };

  const getPerformanceColor = (value: number, max: number = 1) => {
    const percentage = (value / max) * 100;
    if (percentage >= 85) return 'var(--color-success)';
    if (percentage >= 70) return 'var(--color-ocean-accent)';
    if (percentage >= 50) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  return (
    <section id="leaderboard" className="leaderboard-section">
      <div className="leaderboard-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="leaderboard-title gradient-text">
            Model Performance Leaderboard
          </h2>
          <p className="leaderboard-subtitle">
            Comprehensive evaluation of state-of-the-art LLMs on long-form factuality benchmarks
          </p>
        </motion.div>

        <motion.div
          className="benchmark-selector"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {benchmarks.map((benchmark) => (
            <button
              key={benchmark}
              onClick={() => setSelectedBenchmark(benchmark)}
              className={`benchmark-btn ${selectedBenchmark === benchmark ? 'active' : ''}`}
            >
              {benchmark === 'average' ? '📊 Overall Average' : benchmark}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="leaderboard-table-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th className="rank-col">Rank</th>
                <th className="model-col" onClick={() => handleSort('model')}>
                  Model {sortKey === 'model' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th className="metric-col" onClick={() => handleSort('f1Score')}>
                  F1@K' Score {sortKey === 'f1Score' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th className="metric-col" onClick={() => handleSort('precision')}>
                  Precision {sortKey === 'precision' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th className="metric-col" onClick={() => handleSort('tokens')}>
                  Tokens {sortKey === 'tokens' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th className="metric-col" onClick={() => handleSort('cost')}>
                  Cost ($) {sortKey === 'cost' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((entry, index) => (
                <motion.tr
                  key={`${entry.model}-${entry.benchmark}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.01, backgroundColor: 'var(--color-accent)' }}
                  className="table-row"
                >
                  <td className="rank-col">
                    <span className={getRankBadgeClass(index)}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="model-col">
                    <strong>{entry.model}</strong>
                  </td>
                  <td className="metric-col">
                    <div className="metric-cell">
                      <span className="metric-value" style={{ color: getPerformanceColor(entry.f1Score) }}>
                        {entry.f1Score.toFixed(3)}
                      </span>
                      <div className="metric-bar">
                        <div
                          className="metric-bar-fill"
                          style={{
                            width: `${entry.f1Score * 100}%`,
                            backgroundColor: getPerformanceColor(entry.f1Score)
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="metric-col">
                    <div className="metric-cell">
                      <span className="metric-value" style={{ color: getPerformanceColor(entry.precision) }}>
                        {entry.precision.toFixed(3)}
                      </span>
                      <div className="metric-bar">
                        <div
                          className="metric-bar-fill"
                          style={{
                            width: `${entry.precision * 100}%`,
                            backgroundColor: getPerformanceColor(entry.precision)
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="metric-col">
                    <span className="metric-value">
                      {Math.round(entry.tokens).toLocaleString()}
                    </span>
                  </td>
                  <td className="metric-col">
                    <span className="metric-value">
                      ${entry.cost.toFixed(3)}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div
          className="leaderboard-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>
            <strong>Note:</strong> F1@K' measures both precision and recall with symmetric penalties.
            Higher scores indicate better factual accuracy. Token costs and pricing vary by model and benchmark.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
