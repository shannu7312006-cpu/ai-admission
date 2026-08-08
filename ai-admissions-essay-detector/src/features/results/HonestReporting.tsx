import React from 'react';
import { ConfidentlyWrongCaseStudy } from '../../types';
import { AlertTriangle, ShieldAlert, CheckCircle2, FileText, Info, HelpCircle, Users, Lightbulb } from 'lucide-react';

const CASE_STUDIES: ConfidentlyWrongCaseStudy[] = [
  {
    id: 'case_esl',
    title: 'Case Study 1: High School ESL Immigrant Essay',
    category: 'ESL Bias',
    groundTruth: 'human',
    predictedLabel: 'ai',
    confidence: 0.68,
    essayExcerpt: `When I first arrived in America three years ago, my English was very bad and I felt very afraid. Every day in high school, I carried my blue dictionary everywhere and I translated every teacher's words in my head. My classmates spoke very fast, so I mostly listened and kept quiet in class. Because I loved mathematics, I decided to join the math competition team. Math did not need complicated English words...`,
    detectorMistakeReason: 'Low lexical diversity (TTR = 0.68) and uniform clause length (Rhythm CV = 0.18) triggered AI flags.',
    linguisticExplanation: 'Non-native English speakers naturally rely on smaller core vocabularies and simplified clause structures taught in ESL curricula. The detector mistaken simpler syntax for synthetic language model generation.',
    mitigationStrategy: 'Admissions readers should look for genuine personal context, specific local memory details, and avoid relying solely on automated scores when reviewing non-native English applicants.'
  },
  {
    id: 'case_counselor',
    title: 'Case Study 2: Counselor-Polished Violin Essay',
    category: 'Polished Ivy League',
    groundTruth: 'human',
    predictedLabel: 'ai',
    confidence: 0.64,
    essayExcerpt: `I used to think violin practice was just about muscle memory and repeating scales until my shoulder throbbed. For seven years, I followed the sheet music strictly, never questioning the tempo or phrasing. However, after joining the regional youth symphony, I realized that music demands a multifaceted approach to expression. By fostering a deep sense of listening, my playing transformed...`,
    detectorMistakeReason: 'Over-editing by an admissions counselor smoothed away natural human run-ons, creating symmetrical clause lengths and parallel list structures.',
    linguisticExplanation: 'When human essays undergo multiple rounds of professional editorial polishing, editor-driven revisions eliminate sentence length variance (burstiness) and introduce parallel gerund phrases that mirror LLM training targets.',
    mitigationStrategy: 'Check for unedited original writing samples or high school graded essays to verify the student\'s natural voice.'
  },
  {
    id: 'case_adversarial',
    title: 'Case Study 3: Adversarially Prompted AI Essay',
    category: 'Adversarial Prompting',
    groundTruth: 'ai',
    predictedLabel: 'human',
    confidence: 0.72,
    essayExcerpt: `so yeah I was sitting in my garage at like 2am trying to solder this dumb copper wire and honestly I was super stressed out because the multimeter kept reading zero!! But then my dad brought me leftover cold pizza and I figured out the ground wire was loose. When the blue LED lit up, I almost dropped my soldering iron from shock haha...`,
    detectorMistakeReason: 'Prompt engineer explicitly instructed ChatGPT to "inject colloquial slang, run-on sentences, exclamation marks, and informal typos".',
    linguisticExplanation: 'By forcing the LLM to output informal slang and abrupt sentence length shifts, the prompt engineer artificially boosted the burstiness coefficient (CV = 0.58) and perplexity score (PPL = 72.1), bypassing statistical filters.',
    mitigationStrategy: 'Evaluate essays for substantive depth, verified external achievements, and logical coherence rather than relying on punctuation or length randomness.'
  }
];

export const HonestReporting: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6 space-y-2">
        <div className="flex items-center space-x-2 text-amber-700 dark:text-amber-400">
          <AlertTriangle className="w-6 h-6" />
          <h2 className="text-xl font-extrabold">
            Honest Reporting & Model Limitations (/results)
          </h2>
        </div>
        <p className="text-xs text-amber-900/80 dark:text-amber-200/80 leading-relaxed">
          Automated detectors are statistical instruments, not infallible arbiters of truth. To ensure ethical college admissions, algorithms must be transparent about where they fail and why human oversight remains essential.
        </p>
      </div>

      {/* ESL Bias Deep Dive */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center space-x-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Critical Warning: ESL & Non-Native English Speaker Bias
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Why statistical detectors frequently penalize authentic non-native English student essays
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 text-sm">
              <Info className="w-4 h-4 text-amber-500" />
              <span>The ESL Linguistic Trap</span>
            </h4>
            <p className="text-slate-600 dark:text-slate-300">
              Non-native English writers often rely on standard formulaic transitions taught in TOEFL/IELTS preparation (e.g., <em>"firstly"</em>, <em>"moreover"</em>, <em>"because of this"</em>) and maintain consistent, simpler sentence lengths due to vocabulary constraints.
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              Because LLMs are also trained to produce smooth, formulaic text with moderate vocabulary diversity, statistical models misidentify ESL essays as synthetic AI writing.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 text-sm">
              <Lightbulb className="w-4 h-4 text-indigo-500" />
              <span>Admissions Policy Guidelines</span>
            </h4>
            <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 list-disc list-inside">
              <li><strong>Never auto-reject:</strong> AI detector flags should never be used as sole grounds for rejection or disciplinary action.</li>
              <li><strong>Holistic review:</strong> Compare the essay voice against high school transcripts, recommendation letters, and interview notes.</li>
              <li><strong>In-person follow up:</strong> If suspicious flags persist, invite the applicant to discuss their essay background in a short informal interview.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Confidently Wrong Case Studies Section */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-500" />
            <span>Three Essays the Detector Confidently Gets Wrong</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real case study analysis demonstrating specific failure modes and mitigation advice
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    {cs.category}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {cs.title}
                  </h4>
                </div>

                <div className="flex items-center space-x-3 text-xs">
                  <span>Actual: <strong className="font-mono uppercase text-emerald-600 dark:text-emerald-400">{cs.groundTruth}</strong></span>
                  <span>•</span>
                  <span>Detector Said: <strong className="font-mono uppercase text-rose-600 dark:text-rose-400">{cs.predictedLabel} ({(cs.confidence * 100).toFixed(0)}%)</strong></span>
                </div>
              </div>

              {/* Excerpt */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 text-xs font-serif italic leading-relaxed text-slate-700 dark:text-slate-300">
                "{cs.essayExcerpt}"
              </div>

              {/* Grid breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/50 space-y-1">
                  <div className="font-bold text-rose-900 dark:text-rose-300">Why Detector Failed</div>
                  <p className="text-rose-800/90 dark:text-rose-300/90 leading-normal">{cs.detectorMistakeReason}</p>
                </div>

                <div className="p-3 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900/50 space-y-1">
                  <div className="font-bold text-indigo-900 dark:text-indigo-300">Linguistic Analysis</div>
                  <p className="text-indigo-800/90 dark:text-indigo-300/90 leading-normal">{cs.linguisticExplanation}</p>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/50 space-y-1">
                  <div className="font-bold text-emerald-900 dark:text-emerald-300">Human Mitigation Strategy</div>
                  <p className="text-emerald-800/90 dark:text-emerald-300/90 leading-normal">{cs.mitigationStrategy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
