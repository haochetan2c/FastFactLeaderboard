import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Section } from './components/Section';
import { Leaderboard } from './components/Leaderboard';
import './App.css';

function App() {
  const sections = [
    'abstract',
    'introduction',
    'related-work',
    'analysis',
    'fastfact-method',
    'efficiency',
    'experiments',
    'conclusion',
    'leaderboard'
  ];

  return (
    <div className="app">
      <Header sections={sections} />
      <Hero />

      <Section id="abstract" title="Abstract">
        <p>
          Evaluating the factuality of long-form generations from Large Language Models (LLMs) remains challenging due to accuracy issues and costly human assessment. Prior efforts attempt this by decomposing text into claims, searching for evidence, and verifying claims, but suffer from critical drawbacks:
        </p>
        <ol>
          <li><strong>Inefficiency</strong> due to complex pipeline components unsuitable for long LLM outputs</li>
          <li><strong>Ineffectiveness</strong> stemming from inaccurate claim sets and insufficient evidence collection of one-line snippets</li>
        </ol>
        <p>
          To address these limitations, we propose <strong>FaStFact</strong>, a fast and strong evaluation framework that achieves the highest alignment with human evaluation and efficiency among existing baselines.
        </p>
        <p>
          FaStFact first employs <strong>chunk-level claim extraction</strong> integrated with <strong>confidence-based pre-verification</strong>, significantly reducing the cost of web searching and inference calling while ensuring reliability. For searching and verification, it collects <strong>document-level evidence</strong> from crawled webpages and selectively retrieves it during verification, addressing the evidence insufficiency problem in previous pipelines.
        </p>
        <p>
          Extensive experiments based on an aggregated and manually annotated benchmark demonstrate the reliability of FaStFact in both efficiently and effectively evaluating the factuality of long-form LLM generations.
        </p>
      </Section>

      <Section id="introduction" title="Introduction">
        <p>
          Large Language Models (LLMs) have demonstrated remarkable progress on downstream tasks. Despite these advancements, a significant challenge remains in their ability to reliably answer in-depth factuality questions. A particular concern is the tendency for LLMs to generate factual errors where claims directly contradict established ground-truth knowledge, a problem especially prevalent in longer texts.
        </p>
        <p>
          Existing methods for evaluating LLM-generated long-form text, such as <strong>FActScore</strong> and <strong>SAFE</strong>, typically follow a three-stage pipeline:
        </p>
        <ol>
          <li>Decomposing the generated text into a list of atomic claims</li>
          <li>Retrieving relevant evidence for each claim from sources like Wikipedia or Google Search</li>
          <li>Verifying each claim against the retrieved evidence to determine its factuality</li>
        </ol>
        <p>
          While these pipelines offer a structured approach to factuality assessment, they are not without their limitations. In this paper, we first analyze prior factuality evaluation methods and find that existing pipelines suffer from significant drawbacks in both <strong>efficiency</strong> and <strong>effectiveness</strong>, substantially hindering their applicability.
        </p>
        <h3>Key Problems Identified</h3>
        <p>
          <strong>Inefficiency</strong> stems from sentence-level decomposition and separate decontextualization during claim extraction, which subsequently harms the later verification steps. The high processing time and inference costs significantly limit practical use, particularly for evaluating the increasingly lengthy outputs of modern LLMs.
        </p>
        <p>
          <strong>Ineffectiveness:</strong> Metrics using hierarchical sentence-level decomposition yield inaccurate or incomplete claim sets. They mistakenly include unverifiable or redundant claims while missing essential information. Furthermore, existing methods often struggle with insufficient evidence retrieval, frequently relying on short, inadequate snippets that prevent conclusive verification even when ample online information exists.
        </p>
      </Section>

      <Section id="related-work" title="Related Work">
        <p>
          LLMs exhibit factual errors, particularly in open-ended QA responses, leading to the development of factuality evaluation benchmarks. While early efforts utilized short-form benchmarks like SimpleQA, TruthfulQA, and HalluQA to assess individual factoids based on answer-matching correctness, evaluating the factuality of complex long-form generations presents greater challenges.
        </p>
        <h3>Decompose-Then-Verify Framework</h3>
        <p>
          The prevailing approach for long-form factuality evaluation is the decompose-then-verify framework. Key systems include:
        </p>
        <ul>
          <li><strong>FActScore:</strong> Pioneered this framework for biographies using a closed-domain corpus (Wikipedia)</li>
          <li><strong>SAFE:</strong> Extended evidence gathering to open-domain search with Google</li>
          <li><strong>ExpertQA & Factcheck-Bench:</strong> Broadened evaluation to expert domains and general fact-checking</li>
          <li><strong>VeriScore:</strong> Refined claim extraction and context engineering</li>
          <li><strong>FacTool:</strong> Broadened evaluation domains to include reasoning, coding, and scientific literature</li>
        </ul>
        <h3>Evaluation Metrics</h3>
        <p>
          Early efforts like FActScore utilized a simple precision metric measuring the percentage of factually correct claims. SAFE introduced the <strong>F1@K metric</strong>, which incorporates both precision and recall, penalizing responses that don't contain sufficient supported claims compared to a domain-averaged number K.
        </p>
      </Section>

      <Section id="analysis" title="Analysis of Existing Systems">
        <h3>Inefficient Claim Extraction</h3>
        <p>
          Existing factuality evaluation pipelines are inefficient in token cost and processing time, hurting their applicability and scalability. Such inefficiency can be mainly attributed to two specific designs:
        </p>
        <ul>
          <li>
            <strong>Checks and Revisions:</strong> Existing pipelines perform checks and revisions after decomposing each sentence, including relevance checks and decontextualization. These steps necessitate sequential inference calls, substantially increasing both token cost and inference latency. With advanced extractor models, these have become redundant legacy practices.
          </li>
          <li>
            <strong>Sentence-Level Claim Extraction:</strong> The current default of sentence-level claim extraction necessitates massive inference calls. A long-form generation is parsed into single sentences for the claim extractor to extract factual claims from each sentence independently. While comprehensive, its computational cost scales linearly with text length.
          </li>
        </ul>
        
        <h3>Ineffective Claim Extraction</h3>
        <p>
          Through case studies and statistical analyses, we identified three major categories of claim extraction failures:
        </p>
        <ul>
          <li>
            <strong>(A) Unverifiable Claims:</strong> Statements that fail to describe a single event or state with necessary modifiers
            <ul>
              <li>Subjective: opinions, hypotheticals, future predictions</li>
              <li>Tautology: claims that restate themselves and carry no meaning</li>
              <li>Ambiguous: equivocal information or contextually dependent claims</li>
            </ul>
          </li>
          <li>
            <strong>(B) Redundant Claims:</strong> Repeated statements covering identical information
            <ul>
              <li>Intra-sentence redundancy: overlapping claims from the same sentence</li>
              <li>Inter-sentence redundancy: overlapping claims across different sentences</li>
            </ul>
          </li>
          <li>
            <strong>(C) Missing Claims:</strong> Verifiable statements that should have been extracted
            <ul>
              <li>Removed by relevance checks: valid claims incorrectly labeled as irrelevant</li>
              <li>Missed by the extractor: failure to extract informative parts</li>
            </ul>
          </li>
        </ul>
        <p>
          A case inspection of SAFE revealed a striking <strong>68% failure rate</strong> (39 problematic cases among 57 claims) in claim extraction.
        </p>

        <h3>Unreliable Evidence-Based Verification</h3>
        <p>
          Current search-augmented evaluations provide only limited evidence for the verifier. A common practice is to use the short snippet (20–40 tokens) returned with each search result via the Serper API as the sole evidence, rather than the richer content on the linked webpages. These truncated, incomplete sentences offer little meaningful context for fact-checking, often forcing verifiers into inconclusive decisions even when sufficient information exists online.
        </p>
      </Section>

      <Section id="fastfact-method" title="FaStFact Method">
        <p>
          To address the limitations of existing pipelines, we propose FaStFact, a factuality evaluation framework of novel pipeline and metric design for efficient assessment of long-form generation.
        </p>

        <h3>1. Claim Extraction & Pre-Verification</h3>
        <p>
          <strong>Chunk Window with Configurable Stride:</strong> We replace the sentence-level sliding window with a flexibly configurable chunk window. The chunk stride <em>w</em> (number of sentences within a chunk) is configurable between 1 (sentence-level) and the entire response length. This brings several benefits:
        </p>
        <ul>
          <li>Scales efficiency by reducing the number of inference calls</li>
          <li>Empowers the extractor to be more immune to extracting redundant and unverifiable claims</li>
          <li>Enables tuning the granularity of factuality evaluation</li>
        </ul>
        <p>
          <strong>Verifiable Claim Extraction:</strong> Instead of post-hoc claim checks and revisions, we task the LLM extractor to handle these together in extraction in one inference, by following explicit instructions and few-shot demonstrations to generate verifiable atomic claims.
        </p>
        <p>
          <strong>Confidence-Based Pre-Verification:</strong> We exploit LLMs' internal knowledge to verify simple claims where external evidence is not necessary. FaStFact tasks the extractor model to classify its confidence in determining the relevance and factual correctness of each claim right after extraction, choosing from labels: ["Irrelevant", "Supported", "Non-supported", "Likely Supported", "Likely Non-supported", "Unsure"].
        </p>
        <p>
          A pre-verification label is accepted as valid for skipping subsequent evidence searching and verifying steps only if:
        </p>
        <ol>
          <li>The pre-verification label is definite ("Supported", "Non-supported", or "Irrelevant")</li>
          <li>The label token's predictive confidence <em>C</em> (normalized log probabilities) is higher than a calibrated threshold</li>
        </ol>

        <h3>2. Document-Level Evidence Search</h3>
        <p>
          For extracted claims that fail the pre-verification confidence check, we use them as queries to search the open web for relevant evidence. Instead of collecting short SERPER snippets (23.75 words on average), we access each searched URL link and fetch the <strong>entire web page content</strong> (7054.29 words per piece on average).
        </p>
        <p>
          This provides a much longer and grounded context serving as an informative knowledge base, which can assist claim verification significantly. The number of searched results is a configurable hyperparameter.
        </p>

        <h3>3. Retrieval-Augmented Verification</h3>
        <p>
          During the claim verification stage, the verifier is provided with the searched evidence as a reference context. To avoid over-long input context and make efficient use of the document-level knowledge base, we retrieve multiple chunks that are most relevant to the original claim using a <strong>BM2.5 retriever</strong>, and append them as evidence for the verifier.
        </p>
        <p>
          For evidence-based verification labels, we ask the verifier to choose from: ["supported", "refuted", "conflicting evidence", "not enough evidence", "unverifiable"]. This multi-class labeling offers transparency, robustness, and backtracking capabilities.
        </p>

        <h3>4. FaStFact Score Metric</h3>
        <p>
          We propose an improved F1@K' metric that addresses weaknesses in SAFE's F1@K:
        </p>
        <ul>
          <li><strong>Ground-truth K':</strong> Rather than setting a uniform domain-level K, we provide response-level K' regarding the total number of valid claims extracted from the specific long-form generation</li>
          <li><strong>Symmetrical Penalty:</strong> We revise the factual recall formula to impose symmetric penalties for both insufficient and excessive claim coverage, avoiding the verbosity blindspot</li>
        </ul>
        <p>
          The recall formula uses a sigmoid-based penalty:
        </p>
        <p style={{textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '1.125rem', margin: '1.5rem 0'}}>
          R<sub>K'</sub>(y) = 2 / (1 + e<sup>γ|S(y) - K'|</sup>)
        </p>
        <p>
          This creates equal penalties if the number of verifiable claims either exceeds or falls short of the ground-truth K'(y).
        </p>
      </Section>

      <Section id="efficiency" title="Efficiency Analysis">
        <p>
          We systematically compare the efficiency of FaStFact with existing evaluation baselines through complexity analysis. The total cost and processing time of an evaluation pipeline is dominated by two operations: <strong>LLM Inference Calls</strong> and <strong>Evidence Search</strong>.
        </p>

        <h3>Complexity Comparison</h3>
        <table>
          <thead>
            <tr>
              <th>Pipeline</th>
              <th>Extractor Calls</th>
              <th>Search Queries</th>
              <th>Verifier Calls</th>
              <th>Total LLM Calls</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>FactScore</td>
              <td>N</td>
              <td>0</td>
              <td>M</td>
              <td>N + M</td>
            </tr>
            <tr>
              <td>VeriScore</td>
              <td>N</td>
              <td>kM</td>
              <td>M</td>
              <td>N + M</td>
            </tr>
            <tr>
              <td>SAFE</td>
              <td>N + 2M (+kM)</td>
              <td>kM</td>
              <td>M</td>
              <td>N + (3+k)M</td>
            </tr>
            <tr>
              <td><strong>FaStFact</strong></td>
              <td><strong>N/w</strong></td>
              <td><strong>pkM</strong></td>
              <td><strong>pM</strong></td>
              <td><strong>N/w + pM</strong></td>
            </tr>
          </tbody>
        </table>
        <p style={{marginTop: '1rem', fontSize: '0.9375rem', color: 'var(--color-text-muted)'}}>
          Where N = number of sentences, M = number of claims, k = search queries per claim, p = fraction of claims requiring verification (0 ≤ p ≤ 1), w = chunk stride (1 ≤ w ≤ N)
        </p>

        <h3>Key Insights</h3>
        <ul>
          <li><strong>Chunk-level processing:</strong> Reduces extractor calls from N to N/w</li>
          <li><strong>Confidence-based pre-verification:</strong> Filters claims to pM, reducing both search and verification costs</li>
          <li><strong>Overall complexity:</strong> O(N/w + pM) vs. O(N + M) for baselines</li>
        </ul>
        <p>
          In practice, with w=10 and p=0.3, FaStFact achieves approximately <strong>70% reduction</strong> in total LLM inference calls compared to VeriScore.
        </p>
      </Section>

      <Section id="experiments" title="Experiments">
        <h3>FaStFact-Bench</h3>
        <p>
          We aggregate and manually annotate a benchmark <strong>FaStFact-Bench</strong> consisting of 400 pairs of long-form QA, sampled from five representative benchmarks:
        </p>
        <ul>
          <li><strong>FActScore-Bio:</strong> Biography generation (80 samples)</li>
          <li><strong>Factcheck-Bench:</strong> General fact-seeking QA (80 samples)</li>
          <li><strong>ExpertQA:</strong> Domain-specific situational QA (80 samples)</li>
          <li><strong>LongFact:</strong> Concept explanation and object description (80 samples)</li>
          <li><strong>HelloBench:</strong> Open-ended QA, advice, and essay writing (80 samples)</li>
        </ul>
        <p>
          The benchmark includes ground-truth annotations for both claim extraction and verification, enabling comprehensive evaluation of pipeline reliability.
        </p>

        <h3>Main Results: FaStFact vs. Baselines</h3>
        <table>
          <thead>
            <tr>
              <th>Evaluation Pipeline</th>
              <th>|ΔK'|</th>
              <th>|ΔF1@K'|</th>
              <th>F1@K'</th>
              <th>Token Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>FaStFact</strong></td>
              <td><strong>3.35</strong></td>
              <td><strong>0.012</strong></td>
              <td><strong>0.780</strong></td>
              <td><strong>5,615</strong></td>
            </tr>
            <tr>
              <td>ExpertQA</td>
              <td>21.26</td>
              <td>0.127</td>
              <td>0.919</td>
              <td>7,893</td>
            </tr>
            <tr>
              <td>FacTool</td>
              <td>9.09</td>
              <td>0.195</td>
              <td>0.987</td>
              <td>4,480</td>
            </tr>
            <tr>
              <td>VeriScore</td>
              <td>7.32</td>
              <td>0.107</td>
              <td>0.899</td>
              <td>22,848</td>
            </tr>
            <tr>
              <td>SAFE</td>
              <td>14.28</td>
              <td>0.168</td>
              <td>0.960</td>
              <td>49,622</td>
            </tr>
          </tbody>
        </table>
        <p style={{marginTop: '1rem', fontSize: '0.9375rem', color: 'var(--color-text-muted)'}}>
          Ground-truth F1@K' = 0.792. Lower variance indicates better alignment with human judgment.
        </p>

        <h3>Key Findings</h3>
        <ul>
          <li>FaStFact shows <strong>lowest variance</strong> from ground-truth scores (|ΔF1@K'| = 0.012)</li>
          <li><strong>88.7% reduction</strong> in token cost compared to SAFE</li>
          <li><strong>75.4% reduction</strong> in token cost compared to VeriScore</li>
          <li>Maintains high alignment with human judgment while being significantly more efficient</li>
        </ul>

        <h3>Ablation Studies</h3>
        <p>
          We analyzed the impact of altering chunk stride <em>w</em> on extracted claims and token cost. Key findings:
        </p>
        <ul>
          <li>FaStFact is robust to shorter context windows in terms of efficiency and human-machine alignment</li>
          <li>Counterintuitively, as we expand the stride to raise efficiency, claim extraction performance does not deteriorate</li>
          <li>Optimal stride values (w = 28 to MAX) align most closely with ground-truth, highlighting over-decomposition issues in sentence-level extraction</li>
        </ul>
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          This paper discusses the challenges in long-form factuality evaluation and introduces <strong>FaStFact</strong>, a novel pipeline for a more robust and scalable solution. It tackles issues including complex claim decontextualization, inauthentic claim sets, and insufficient evidence retrieval.
        </p>
        <p>
          FaStFact incorporates several key features:
        </p>
        <ul>
          <li><strong>Efficient and flexible chunk-based claim extraction</strong></li>
          <li><strong>Confidence-based pre-verification</strong> leveraging LLM internal knowledge</li>
          <li><strong>Comprehensive document-level evidence retrieval</strong> from web scraping</li>
          <li><strong>Improved F1@K' metric</strong> with symmetric penalties and ground-truth K'</li>
        </ul>
        <p>
          Extensive experiments on FaStFact-Bench demonstrate that FaStFact achieves:
        </p>
        <ul>
          <li><strong>Highest alignment</strong> with human evaluation (|ΔF1@K'| = 0.012)</li>
          <li><strong>Significant efficiency gains</strong> (75-89% reduction in token costs)</li>
          <li><strong>Superior reliability</strong> across diverse benchmarks and task types</li>
        </ul>
        <p>
          Future studies could benefit from using FaStFact for fast factuality evaluation of long-form generations in state-of-the-art models. The framework's flexibility and efficiency make it well-suited for evaluating increasingly lengthy outputs from modern LLMs.
        </p>
      </Section>

      <Leaderboard />

      <footer className="footer">
        <div className="footer-content">
          <p>
            FaStFact: Faster, Stronger Long-Form Factuality Evaluations in LLMs
          </p>
          <p>
            <a href="https://arxiv.org/abs/2510.12839" target="_blank" rel="noopener noreferrer">
              Read the full paper on arXiv
            </a>
            {' | '}
            <a href="https://github.com/Yingjia-Wan/FastFact" target="_blank" rel="noopener noreferrer">
              View code on GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
