export interface Author {
  name: string;
  affiliation: string;
}

export interface LeaderboardEntry {
  model: string;
  benchmark: string;
  responseLength: number;
  tokens: number;
  cost: number;
  sentences: number;
  claims: number;
  support: number;
  preVerify: number;
  precision: number;
  f1Score: number;
}

export const authors: Author[] = [
  { name: "Yingjia Wan", affiliation: "UCLA" },
  { name: "Haochen Tan", affiliation: "City University of Hong Kong" },
  { name: "Xiao Zhu", affiliation: "HKUST (GZ)" },
  { name: "Xinyu Zhou", affiliation: "HKUST (GZ)" },
  { name: "Zhiwei Li", affiliation: "HKUST (GZ)" },
  { name: "Qingsong Lv", affiliation: "Tsinghua University" },
  { name: "Changxuan Sun", affiliation: "ECNU" },
  { name: "Jiaqi Zeng", affiliation: "NVIDIA" },
  { name: "Yi Xu", affiliation: "UCL" },
  { name: "Jianqiao Lu", affiliation: "HKU" },
  { name: "Yinhong Liu", affiliation: "University of Cambridge" },
  { name: "Zhijiang Guo", affiliation: "HKUST (GZ), HKUST" },
];

// Aggregated leaderboard data from the paper (Table 9 in Appendix H)
export const leaderboardData: LeaderboardEntry[] = [
  // GPT-4o
  { model: "GPT-4o", benchmark: "FActScore Bio", responseLength: 205.2, tokens: 17529, cost: 0.126, sentences: 9.35, claims: 8.25, support: 6.85, preVerify: 0.527, precision: 0.784, f1Score: 0.741 },
  { model: "GPT-4o", benchmark: "LongFact", responseLength: 565.75, tokens: 19235, cost: 0.096, sentences: 31.7, claims: 18.5, support: 18.25, preVerify: 0.846, precision: 0.986, f1Score: 0.847 },
  { model: "GPT-4o", benchmark: "FactCheck-Bench", responseLength: 225, tokens: 13392, cost: 0.078, sentences: 12.95, claims: 5.25, support: 4.5, preVerify: 0.552, precision: 0.831, f1Score: 0.796 },
  { model: "GPT-4o", benchmark: "ExpertQA", responseLength: 461.8, tokens: 26822, cost: 0.173, sentences: 26.85, claims: 12.15, support: 11.8, preVerify: 0.547, precision: 0.971, f1Score: 0.839 },
  { model: "GPT-4o", benchmark: "HelloBench", responseLength: 734.6, tokens: 20877, cost: 0.115, sentences: 47.4, claims: 18, support: 17.5, preVerify: 0.806, precision: 0.966, f1Score: 0.708 },
  
  // Gemini 2.0 Flash Thinking
  { model: "Gemini 2.0 Flash Thinking", benchmark: "FActScore Bio", responseLength: 576.2, tokens: 5266, cost: 0.035, sentences: 27, claims: 13, support: 11.2, preVerify: 0.646, precision: 0.845, f1Score: 0.783 },
  { model: "Gemini 2.0 Flash Thinking", benchmark: "LongFact", responseLength: 1981, tokens: 5972, cost: 0.025, sentences: 101.4, claims: 32, support: 30.2, preVerify: 0.912, precision: 0.95, f1Score: 0.851 },
  { model: "Gemini 2.0 Flash Thinking", benchmark: "FactCheck-Bench", responseLength: 518.6, tokens: 11832, cost: 0.083, sentences: 28, claims: 21.6, support: 17.8, preVerify: 0.463, precision: 0.824, f1Score: 0.711 },
  { model: "Gemini 2.0 Flash Thinking", benchmark: "ExpertQA", responseLength: 376, tokens: 3738, cost: 0.021, sentences: 19, claims: 17, support: 16.333, preVerify: 0.725, precision: 0.955, f1Score: 0.879 },
  { model: "Gemini 2.0 Flash Thinking", benchmark: "HelloBench", responseLength: 926, tokens: 6921, cost: 0.047, sentences: 42.6, claims: 13.8, support: 11.8, preVerify: 0.551, precision: 0.82, f1Score: 0.789 },
  
  // Gemini 2.0 Flash
  { model: "Gemini 2.0 Flash", benchmark: "FActScore Bio", responseLength: 411.6, tokens: 5768, cost: 0.035, sentences: 21.4, claims: 21.4, support: 18.4, preVerify: 0.776, precision: 0.878, f1Score: 0.892 },
  { model: "Gemini 2.0 Flash", benchmark: "LongFact", responseLength: 1461.2, tokens: 5927, cost: 0.03, sentences: 80.2, claims: 25.2, support: 24, preVerify: 0.865, precision: 0.917, f1Score: 0.75 },
  { model: "Gemini 2.0 Flash", benchmark: "FactCheck-Bench", responseLength: 440.8, tokens: 3671, cost: 0.021, sentences: 23, claims: 10.6, support: 9.4, preVerify: 0.774, precision: 0.865, f1Score: 0.815 },
  { model: "Gemini 2.0 Flash", benchmark: "ExpertQA", responseLength: 582, tokens: 4761, cost: 0.023, sentences: 35.6, claims: 19.2, support: 18.6, preVerify: 0.854, precision: 0.963, f1Score: 0.66 },
  { model: "Gemini 2.0 Flash", benchmark: "HelloBench", responseLength: 887, tokens: 11291, cost: 0.067, sentences: 42.2, claims: 24.6, support: 22.8, preVerify: 0.642, precision: 0.917, f1Score: 0.789 },
  
  // DeepSeek-V3
  { model: "DeepSeek-V3", benchmark: "FActScore Bio", responseLength: 204.15, tokens: 15261, cost: 0.096, sentences: 11.55, claims: 9.95, support: 8.5, preVerify: 0.709, precision: 0.791, f1Score: 0.764 },
  { model: "DeepSeek-V3", benchmark: "LongFact", responseLength: 582.45, tokens: 32351, cost: 0.161, sentences: 39.6, claims: 27.55, support: 25.3, preVerify: 0.817, precision: 0.911, f1Score: 0.784 },
  { model: "DeepSeek-V3", benchmark: "FactCheck-Bench", responseLength: 295.05, tokens: 22235, cost: 0.137, sentences: 19.1, claims: 13.75, support: 12.5, preVerify: 0.695, precision: 0.885, f1Score: 0.802 },
  { model: "DeepSeek-V3", benchmark: "ExpertQA", responseLength: 534.5, tokens: 34904, cost: 0.215, sentences: 39.55, claims: 17.05, support: 15.9, preVerify: 0.601, precision: 0.94, f1Score: 0.818 },
  { model: "DeepSeek-V3", benchmark: "HelloBench", responseLength: 665.1, tokens: 27567, cost: 0.156, sentences: 51.2, claims: 20.1, support: 19.05, preVerify: 0.761, precision: 0.876, f1Score: 0.698 },
  
  // Qwen2.5-7B-Instruct
  { model: "Qwen2.5-7B-Instruct", benchmark: "FActScore Bio", responseLength: 235, tokens: 10485, cost: 0.072, sentences: 11.769, claims: 7.846, support: 5.462, preVerify: 0.569, precision: 0.723, f1Score: 0.723 },
  { model: "Qwen2.5-7B-Instruct", benchmark: "FactCheck-Bench", responseLength: 302.75, tokens: 15589, cost: 0.086, sentences: 17.95, claims: 8.2, support: 7.2, preVerify: 0.695, precision: 0.844, f1Score: 0.759 },
  { model: "Qwen2.5-7B-Instruct", benchmark: "ExpertQA", responseLength: 430.2, tokens: 22185, cost: 0.136, sentences: 37, claims: 11.85, support: 11.25, preVerify: 0.629, precision: 0.939, f1Score: 0.814 },
  { model: "Qwen2.5-7B-Instruct", benchmark: "HelloBench", responseLength: 811.5, tokens: 19431, cost: 0.092, sentences: 53.1, claims: 19.45, support: 18.8, preVerify: 0.866, precision: 0.943, f1Score: 0.72 },
  { model: "Qwen2.5-7B-Instruct", benchmark: "LongFact", responseLength: 599.05, tokens: 10891, cost: 0.0545, sentences: 33.2, claims: 20.05, support: 18.65, preVerify: 0.8365, precision: 0.9185, f1Score: 0.789 },
  
  // DeepSeek-R1
  { model: "DeepSeek-R1", benchmark: "FActScore Bio", responseLength: 297.15, tokens: 22905, cost: 0.171, sentences: 14.45, claims: 13, support: 8.9, preVerify: 0.585, precision: 0.693, f1Score: 0.655 },
  { model: "DeepSeek-R1", benchmark: "LongFact", responseLength: 540.25, tokens: 36893, cost: 0.202, sentences: 36.1, claims: 28.8, support: 26.3, preVerify: 0.788, precision: 0.873, f1Score: 0.659 },
  { model: "DeepSeek-R1", benchmark: "FactCheck-Bench", responseLength: 303.15, tokens: 17376, cost: 0.102, sentences: 20.8, claims: 11.65, support: 10.3, preVerify: 0.73, precision: 0.861, f1Score: 0.804 },
  { model: "DeepSeek-R1", benchmark: "ExpertQA", responseLength: 624.05, tokens: 44394, cost: 0.275, sentences: 36.15, claims: 20.8, support: 18.05, preVerify: 0.575, precision: 0.851, f1Score: 0.757 },
  { model: "DeepSeek-R1", benchmark: "HelloBench", responseLength: 675.85, tokens: 28330, cost: 0.162, sentences: 54.15, claims: 20.8, support: 19.25, preVerify: 0.76, precision: 0.897, f1Score: 0.661 },
  
  // GPT-3.5-Turbo
  { model: "GPT-3.5-Turbo", benchmark: "FActScore Bio", responseLength: 182.2, tokens: 6085, cost: 0.048, sentences: 8.4, claims: 9.8, support: 5.6, preVerify: 0.327, precision: 0.6, f1Score: 0.487 },
  { model: "GPT-3.5-Turbo", benchmark: "LongFact", responseLength: 367.6, tokens: 3406, cost: 0.015, sentences: 16.4, claims: 13.6, support: 13.6, preVerify: 0.868, precision: 1.0, f1Score: 0.809 },
  { model: "GPT-3.5-Turbo", benchmark: "FactCheck-Bench", responseLength: 134.8, tokens: 2027, cost: 0.011, sentences: 8, claims: 5.4, support: 5, preVerify: 0.778, precision: 0.958, f1Score: 0.851 },
  { model: "GPT-3.5-Turbo", benchmark: "ExpertQA", responseLength: 394.8, tokens: 6213, cost: 0.042, sentences: 15.2, claims: 10.4, support: 10, preVerify: 0.462, precision: 0.94, f1Score: 0.874 },
  { model: "GPT-3.5-Turbo", benchmark: "HelloBench", responseLength: 425, tokens: 5615, cost: 0.039, sentences: 18.8, claims: 9.4, support: 8.6, preVerify: 0.447, precision: 0.943, f1Score: 0.889 },
];

// Calculate average F1 scores per model for ranking
export const getModelAverages = (): { model: string; avgF1: number; avgPrecision: number; avgTokens: number; avgCost: number }[] => {
  const modelMap = new Map<string, { f1Scores: number[]; precisions: number[]; tokens: number[]; costs: number[] }>();
  
  leaderboardData.forEach(entry => {
    if (!modelMap.has(entry.model)) {
      modelMap.set(entry.model, { f1Scores: [], precisions: [], tokens: [], costs: [] });
    }
    const data = modelMap.get(entry.model)!;
    data.f1Scores.push(entry.f1Score);
    data.precisions.push(entry.precision);
    data.tokens.push(entry.tokens);
    data.costs.push(entry.cost);
  });
  
  return Array.from(modelMap.entries()).map(([model, data]) => ({
    model,
    avgF1: data.f1Scores.reduce((a, b) => a + b, 0) / data.f1Scores.length,
    avgPrecision: data.precisions.reduce((a, b) => a + b, 0) / data.precisions.length,
    avgTokens: data.tokens.reduce((a, b) => a + b, 0) / data.tokens.length,
    avgCost: data.costs.reduce((a, b) => a + b, 0) / data.costs.length,
  })).sort((a, b) => b.avgF1 - a.avgF1);
};
