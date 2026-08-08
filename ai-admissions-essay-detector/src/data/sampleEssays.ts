/**
 * Sample Admissions Essays for Instant Testing
 */

export interface SampleEssay {
  id: string;
  title: string;
  type: 'Human' | 'AI Generated' | 'ESL Human' | 'Mixed/Edited';
  description: string;
  text: string;
}

export const SAMPLE_ESSAYS: SampleEssay[] = [
  {
    id: 'human_ivy',
    title: 'Authentic Human Personal Narrative',
    type: 'Human',
    description: 'A genuine high school student essay featuring personal vulnerability, idiomatic language, and variable sentence cadence.',
    text: `My fingers smelled like stale solder and burnt flux for three weeks straight during winter break. While my friends posted photos from skiing trips, I was crouched on my garage floor surrounded by copper wiring, three broken microcontrollers, and a half-eaten pizza box. I was trying to build an automated water-salinity sensor for our local community garden, but the sensors kept frying every time the voltage spiked. 

I almost quit on Thursday night. The multimeter read zero for the fifth time, and my dad knocked on the door to tell me it was 2:30 AM. But when I finally fixed the grounding bridge and saw the LED flicker to steady blue, the relief wasn't just technical—it was personal. That garden supplies fresh tomatoes to twenty neighborhood families, and seeing the live nitrate telemetry load on my phone screen felt better than any A I ever got on an AP Physics exam.`
  },
  {
    id: 'ai_gpt4',
    title: 'AI Generated Essay (GPT-4o)',
    type: 'AI Generated',
    description: 'Typical LLM-generated essay with high cliché phrase concentration, uniform sentence lengths, and low perplexity.',
    text: `From a young age, I have always been captivated by the intricate tapestry of computer science and social impact. Delving into the realm of technology has allowed me to foster a deep sense of purpose and intellectual curiosity. Spearheading a community garden telemetry project served as a pivotal milestone in my personal and academic development.

Furthermore, this experience served as a powerful testament to the importance of perseverance and multifaceted problem-solving. By seamlessly integrating hardware engineering with environmental activism, I was able to address a pressing community need. Ultimately, my journey underscores the belief that innovation is not merely about writing code, but about illuminating a beacon of hope for future generations.`
  },
  {
    id: 'ai_claude',
    title: 'AI Generated Essay (Formulaic Transitions)',
    type: 'AI Generated',
    description: 'Symmetrical, highly structured AI essay with formulaic transition markers and parallel clause lengths.',
    text: `In today's rapidly evolving global society, the intersection of technology and human empathy is of paramount importance. It is essential to recognize that true leadership requires not only technical expertise, but also a commitment to service. Throughout my high school career, I have consistently sought opportunities to bridge this gap.

Moreover, serving as the president of the robotics club provided an invaluable opportunity to cultivate collaboration. Through structured workshops and mentorship programs, our team learned to navigate complex challenges with resilience. In conclusion, these experiences have shaped my fundamental worldview, and I am eager to contribute to the vibrant campus community as a dedicated computer science scholar.`
  },
  {
    id: 'esl_human',
    title: 'ESL Non-Native Student Essay (Human)',
    type: 'ESL Human',
    description: 'Authentic non-native English speaker essay with simpler syntax and repetitive transitions, often triggering false positive AI detectors.',
    text: `When I first arrived in America three years ago, my English was very bad and I felt very afraid. Every day in high school, I carried my blue dictionary everywhere and I translated every teacher's words in my head. My classmates spoke very fast, so I mostly listened and kept quiet in class.

Because I loved mathematics, I decided to join the math competition team. Math did not need complicated English words, only numbers and logical steps. Step by step, my team members helped me explain my solutions, and I helped them solve hard geometry problems. Through this experience, I learned that communication is not only about perfect vocabulary, but about working together.`
  },
  {
    id: 'mixed_counselor',
    title: 'Counselor-Polished / Hybrid Essay',
    type: 'Mixed/Edited',
    description: 'A human draft heavily edited by an essay counselor, resulting in a mix of authentic voice and over-engineered parallel clauses.',
    text: `I used to think violin practice was just about muscle memory and repeating scales until my shoulder throbbed. For seven years, I followed the sheet music strictly, never questioning the tempo or phrasing. 

However, after joining the regional youth symphony, I realized that music demands a multifaceted approach to expression. By fostering a deep sense of listening and harmonizing with fellow musicians, my playing transformed. Now, whether I am analyzing a Bach partita or debugging code in Java, I apply the same meticulous discipline to master complex structures.`
  }
];
