/**
 * Benchmark Dataset for AI Essay Detector Evaluation Suite
 */

import { DatasetEntry } from '../types';

export const BENCHMARK_DATASET: DatasetEntry[] = [
  // Human Essays
  {
    id: 'human_01',
    title: 'Garage Electronics & Salinity Sensor',
    authorType: 'human',
    source: 'datasets/human/essay_01_salinity.txt',
    topic: 'STEM / Community Garden',
    wordCount: 168,
    groundTruthLabel: 'human',
    tags: ['Narrative', 'STEM', 'Hands-on', 'Ivy League'],
    content: `My fingers smelled like stale solder and burnt flux for three weeks straight during winter break. While my friends posted photos from skiing trips, I was crouched on my garage floor surrounded by copper wiring, three broken microcontrollers, and a half-eaten pizza box. I was trying to build an automated water-salinity sensor for our local community garden, but the sensors kept frying every time the voltage spiked. I almost quit on Thursday night. The multimeter read zero for the fifth time, and my dad knocked on the door to tell me it was 2:30 AM. But when I finally fixed the grounding bridge and saw the LED flicker to steady blue, the relief wasn't just technical—it was personal.`
  },
  {
    id: 'human_02',
    title: 'Bakery Shifts and Morning Bread',
    authorType: 'human',
    source: 'datasets/human/essay_02_bakery.txt',
    topic: 'Work Experience / Family',
    wordCount: 154,
    groundTruthLabel: 'human',
    tags: ['Work', 'Family', 'Narrative', 'Authentic'],
    content: `At 4:15 AM, the street outside our family bakery is quiet enough to hear the neon sign humming. My task every morning before home room is kneading eighty pounds of sourdough dough. My palms are calloused, and flour permanently coats the inner seams of my denim jacket. People often ask me if I hate waking up while the rest of the city is asleep. But in those dark morning hours, watching raw yeast expand into warm golden loaves, I learned a quiet lesson about consistency that no textbook could ever teach.`
  },
  {
    id: 'human_03',
    title: 'High School ESL Student Journal',
    authorType: 'human',
    source: 'datasets/human/essay_03_esl_immigrant.txt',
    topic: 'Immigration / ESL',
    wordCount: 142,
    groundTruthLabel: 'human',
    tags: ['ESL', 'Immigration', 'Simpler Syntax', 'Personal'],
    content: `When I first arrived in America three years ago, my English was very bad and I felt very afraid. Every day in high school, I carried my blue dictionary everywhere and I translated every teacher's words in my head. My classmates spoke very fast, so I mostly listened and kept quiet in class. Because I loved mathematics, I decided to join the math competition team. Math did not need complicated English words, only numbers and logical steps. Step by step, my team members helped me explain my solutions.`
  },
  {
    id: 'human_04',
    title: 'Debate Tournament Loss & Recovery',
    authorType: 'human',
    source: 'datasets/human/essay_04_debate.txt',
    topic: 'Extracurricular / Public Speaking',
    wordCount: 160,
    groundTruthLabel: 'human',
    tags: ['Debate', 'Growth', 'Human'],
    content: `My voice cracked in the middle of cross-examination during state semifinals. I had spent six months researching tariff policy, but standing under the harsh fluorescent lights of the auditorium, my mind went blank. I lost that round by a single point. Walking out to the bus in the rain, I felt embarrassed. But that defeat forced me to stop relying on memorized scripts and learn how to think on my feet during unscripted moments.`
  },
  {
    id: 'human_05',
    title: 'Hospital Volunteer & Origami Flowers',
    authorType: 'human',
    source: 'datasets/human/essay_05_origami_hospital.txt',
    topic: 'Healthcare / Volunteering',
    wordCount: 158,
    groundTruthLabel: 'human',
    tags: ['Volunteer', 'Empathy', 'Creative'],
    content: `Pediatric oncology wards smell sharply of antiseptic and lavender detergent. As a junior volunteer, my job was simple: restock water cups and clean art supplies. But on Tuesdays, I started bringing square sheets of origami paper. I taught seven-year-old Leo how to fold paper cranes when he was too tired to watch television. Folding paper required patience, quiet focus, and gentle hands—the exact qualities I hope to bring to clinical medicine.`
  },

  // AI Generated Essays
  {
    id: 'ai_01',
    title: 'GPT-4o Tapestry & Delve Essay',
    authorType: 'ai',
    source: 'datasets/ai/essay_gpt4_01.txt',
    topic: 'STEM / Social Impact',
    wordCount: 148,
    groundTruthLabel: 'ai',
    tags: ['GPT-4o', 'Cliché', 'Low Perplexity', 'Robotic'],
    content: `From a young age, I have always been captivated by the intricate tapestry of computer science and social impact. Delving into the realm of technology has allowed me to foster a deep sense of purpose and intellectual curiosity. Spearheading a community garden telemetry project served as a pivotal milestone in my personal and academic development. Furthermore, this experience served as a powerful testament to the importance of perseverance and multifaceted problem-solving.`
  },
  {
    id: 'ai_02',
    title: 'Claude 3.5 Formulaic Leadership',
    authorType: 'ai',
    source: 'datasets/ai/essay_claude_01.txt',
    topic: 'Leadership / Robotics',
    wordCount: 152,
    groundTruthLabel: 'ai',
    tags: ['Claude 3.5', 'Formulaic', 'Symmetrical', 'Parallelism'],
    content: `In today's rapidly evolving global society, the intersection of technology and human empathy is of paramount importance. It is essential to recognize that true leadership requires not only technical expertise, but also a commitment to service. Throughout my high school career, I have consistently sought opportunities to bridge this gap. Moreover, serving as the president of the robotics club provided an invaluable opportunity to cultivate collaboration.`
  },
  {
    id: 'ai_03',
    title: 'Gemini 1.5 Pro Beacon of Hope Essay',
    authorType: 'ai',
    source: 'datasets/ai/essay_gemini_01.txt',
    topic: 'Environmental Science',
    wordCount: 155,
    groundTruthLabel: 'ai',
    tags: ['Gemini 1.5', 'Over-polished', 'Low Burstiness'],
    content: `Environmental sustainability represents one of the most pressing frontiers of the twenty-first century. Reflecting upon my journey as an aspiring environmental scientist, I have learned that passion must be paired with rigorous empirical methodology. By organizing local recycling initiatives, I helped transform our school into a beacon of ecological responsibility. This endeavor underscored the vital role of grassroots organizing.`
  },
  {
    id: 'ai_04',
    title: 'GPT-4o Multifaceted Resonance',
    authorType: 'ai',
    source: 'datasets/ai/essay_gpt4_02.txt',
    topic: 'Music & Mathematics',
    wordCount: 150,
    groundTruthLabel: 'ai',
    tags: ['GPT-4o', 'High Parallelism', 'AI Cliché'],
    content: `Music and mathematics share a profound, harmonious synergy that resonates deeply within my academic soul. Exploring the realm of polyphonic rhythms has allowed me to appreciate the multifaceted nature of quantitative reasoning. By mastering classical piano compositions, I developed a meticulous attention to detail that directly enriched my algorithmic problem solving. Ultimately, this journey stands as a testament to lifelong learning.`
  },
  {
    id: 'ai_05',
    title: 'Llama 3 Crucible of Innovation',
    authorType: 'ai',
    source: 'datasets/ai/essay_llama3_01.txt',
    topic: 'Entrepreneurship',
    wordCount: 145,
    groundTruthLabel: 'ai',
    tags: ['Llama 3', 'Formulaic', 'Over-engineered'],
    content: `In the crucible of modern entrepreneurship, resilience is the defining quality of impactful leaders. It is important to note that founding a peer-tutoring startup required seamlessly integrating business strategy with educational equity. Furthermore, navigating initial setbacks served to reinforce my conviction that challenges are merely catalysts for growth. I look forward to contributing to your vibrant campus.`
  },

  // Validation / Mixed Essays
  {
    id: 'val_01',
    title: 'Over-Polished Counselor Edited (Human Base)',
    authorType: 'mixed',
    source: 'datasets/validation/essay_counselor_edited.txt',
    topic: 'Music & Violin',
    wordCount: 146,
    groundTruthLabel: 'human',
    tags: ['Counselor Edited', 'Borderline', 'Polished'],
    content: `I used to think violin practice was just about muscle memory and repeating scales until my shoulder throbbed. For seven years, I followed the sheet music strictly, never questioning the tempo or phrasing. However, after joining the regional youth symphony, I realized that music demands a multifaceted approach to expression. By fostering a deep sense of listening, my playing transformed.`
  },
  {
    id: 'val_02',
    title: 'Human Narrative with High Vocabulary',
    authorType: 'human',
    source: 'datasets/validation/essay_human_academic.txt',
    topic: 'Philosophy & Literature',
    wordCount: 152,
    groundTruthLabel: 'human',
    tags: ['Academic Human', 'High Vocabulary', 'Complex'],
    content: `Reading Kierkegaard on a cold Tuesday night in my local library felt like picking a lock with a paperclip. His paradoxes resisted easy categorization, forcing me to grapple with existential dread between AP Lit homework sets. I spent weeks filling yellow legal pads with marginalia, trying to reconcile aesthetic immediacy with ethical duty in modern literature.`
  }
];
