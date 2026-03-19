export interface Service {
  id: string;
  name: string;
  category: 'group' | 'private';
  description: string;
  duration: number;
  instructors: string[];
  price: number;
  icon: string;
}

export const services: Service[] = [
  {
    id: 'pilates-flow',
    name: 'Pilates Flow',
    category: 'group',
    description: 'A dynamic mat Pilates class that flows through core-strengthening sequences, postural exercises, and full-body conditioning. Suitable for all levels, with modifications offered throughout. You\'ll leave feeling stronger, taller, and more connected to your body.',
    duration: 55,
    instructors: ['sarah', 'aisha'],
    price: 28,
    icon: '✦',
  },
  {
    id: 'belly-dancing-basics',
    name: 'Belly Dancing Basics',
    category: 'group',
    description: 'Discover the joy of Middle Eastern dance in this welcoming beginner-friendly class. Learn foundational isolations, shimmies, and combinations set to captivating music. No dance experience needed — just bring your enthusiasm and an open heart.',
    duration: 60,
    instructors: ['lina'],
    price: 25,
    icon: '✿',
  },
  {
    id: 'belly-dancing-flow',
    name: 'Belly Dancing Flow',
    category: 'group',
    description: 'An intermediate-level belly dancing class that builds on foundational skills to explore flowing combinations, layering techniques, and expressive choreography. Recommended for students with at least 3 months of belly dancing experience.',
    duration: 60,
    instructors: ['lina'],
    price: 25,
    icon: '✿',
  },
  {
    id: 'stretch-release',
    name: 'Stretch & Release',
    category: 'group',
    description: 'A slow, intentional class focused on improving flexibility and releasing muscular tension. Using a combination of static holds, proprioceptive neuromuscular facilitation (PNF), and breathwork, this class targets the hips, hamstrings, shoulders, and spine. Perfect for athletes and desk workers alike.',
    duration: 50,
    instructors: ['sarah', 'aisha'],
    price: 22,
    icon: '◇',
  },
  {
    id: 'restorative-stretch',
    name: 'Restorative Stretch',
    category: 'group',
    description: 'A deeply calming class using props, long-hold passive stretches, and guided breathwork to melt away tension and promote recovery. Ideal as a Sunday reset or after intense training weeks. Come ready to slow down and let go.',
    duration: 60,
    instructors: ['aisha'],
    price: 22,
    icon: '◇',
  },
  {
    id: 'assisted-stretching',
    name: '1-on-1 Assisted Stretching',
    category: 'private',
    description: 'A personalized hands-on session where your instructor guides you through targeted stretches tailored to your goals and limitations. Using techniques like PNF, passive stretching, and myofascial release, this service dramatically accelerates flexibility gains and reduces chronic tightness.',
    duration: 60,
    instructors: ['sarah', 'mike', 'aisha'],
    price: 95,
    icon: '◈',
  },
  {
    id: 'deep-tissue-massage',
    name: 'Deep Tissue Massage',
    category: 'private',
    description: 'A therapeutic massage targeting the deeper layers of muscle and connective tissue. Ideal for chronic pain, muscle recovery, and postural imbalances. Mike uses slow, deliberate strokes combined with targeted pressure to release stubborn knots and restore healthy tissue function.',
    duration: 60,
    instructors: ['mike'],
    price: 110,
    icon: '◈',
  },
  {
    id: 'swedish-massage',
    name: 'Swedish Relaxation Massage',
    category: 'private',
    description: 'A classic full-body massage using long, flowing strokes to promote relaxation, improve circulation, and ease everyday tension. Perfect for stress relief and general wellbeing. Available in 60 or 90-minute sessions.',
    duration: 60,
    instructors: ['mike'],
    price: 95,
    icon: '◈',
  },
  {
    id: 'private-pilates',
    name: 'Private Pilates',
    category: 'private',
    description: 'A one-on-one Pilates session tailored entirely to your body, goals, and fitness level. Your instructor will design a program around your specific needs — whether rehabilitation, performance enhancement, or general fitness — and give you undivided attention throughout.',
    duration: 55,
    instructors: ['sarah', 'aisha'],
    price: 105,
    icon: '◈',
  },
  {
    id: 'private-belly-dancing',
    name: 'Private Belly Dancing',
    category: 'private',
    description: 'Accelerate your belly dancing journey with private lessons from Lina. Ideal for beginners who want extra guidance, performers preparing for a show, or anyone who wants to refine technique in a focused, judgment-free environment.',
    duration: 60,
    instructors: ['lina'],
    price: 100,
    icon: '◈',
  },
];
