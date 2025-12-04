import { motion } from 'framer-motion';
import { authors } from '../data/paperData';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="hero-title">
            FaStFact: Faster, Stronger Long-Form Factuality Evaluations in LLMs
          </h1>
        </motion.div>

        <motion.div
          className="hero-authors"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {authors.map((author, index) => (
            <span key={index} className="author">
              {author.name}
              <sup className="affiliation-number">{index + 1}</sup>
              {index < authors.length - 1 && ', '}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="hero-affiliations"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {authors.map((author, index) => (
            <div key={index} className="affiliation">
              <sup>{index + 1}</sup> {author.affiliation}
            </div>
          ))}
        </motion.div>

        <motion.div
          className="hero-meta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="meta-item">
            <strong>Published:</strong> EMNLP 2025 Findings
          </div>
          <div className="meta-item">
            <strong>arXiv:</strong> <a href="https://arxiv.org/abs/2510.12839" target="_blank" rel="noopener noreferrer">2510.12839</a>
          </div>
          <div className="meta-item">
            <strong>Code:</strong> <a href="https://github.com/Yingjia-Wan/FastFact" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
