export interface Instructor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  services: string[];
  initials: string;
  colorClass: string;
}

export const instructors: Instructor[] = [
  {
    id: 'sarah',
    name: 'Sarah Chen',
    specialty: 'Pilates & Assisted Stretching',
    bio: 'With over 10 years of experience in classical and contemporary Pilates, Sarah brings a mindful, anatomy-focused approach to every session. Certified through the Pilates Method Alliance, she specializes in postural alignment and injury-preventive movement patterns. Her warm teaching style makes challenging exercises feel both accessible and deeply rewarding.',
    services: ['Pilates Flow', 'Private Pilates', '1-on-1 Assisted Stretching', 'Stretch & Release'],
    initials: 'SC',
    colorClass: 'bg-sage text-white',
  },
  {
    id: 'lina',
    name: 'Lina Moreau',
    specialty: 'Belly Dancing & Movement Arts',
    bio: 'Lina discovered belly dancing in her hometown of Lyon, France, and has since trained with masters across the Middle East and North Africa. She holds certifications in Egyptian classical, tribal fusion, and folkloric styles. Her classes celebrate body positivity, rhythm, and the expressive power of movement — no experience required, just a willingness to play.',
    services: ['Belly Dancing Basics', 'Belly Dancing Flow', 'Private Belly Dancing'],
    initials: 'LM',
    colorClass: 'bg-rose text-white',
  },
  {
    id: 'mike',
    name: 'Mike Torres',
    specialty: 'Massage Therapy & Bodywork',
    bio: 'A licensed massage therapist with 8 years of clinical and spa experience, Mike blends deep tissue, Swedish, myofascial release, and sports massage techniques to meet each client exactly where they are. He completed advanced training in structural integration and holds a special interest in helping athletes and desk workers recover from chronic tension patterns.',
    services: ['Deep Tissue Massage', 'Swedish Relaxation Massage', '1-on-1 Assisted Stretching'],
    initials: 'MT',
    colorClass: 'bg-amber-600 text-white',
  },
  {
    id: 'aisha',
    name: 'Aisha Johnson',
    specialty: 'Pilates & Restorative Stretching',
    bio: "Aisha's journey into wellness began with a passion for dance, which led her to discover how Pilates transformed her body and mind. She holds dual certifications in mat and reformer Pilates and has trained with leading instructors across the US. Known for her calm, encouraging energy, Aisha creates a safe space for all levels to explore their movement potential.",
    services: ['Pilates Flow', 'Private Pilates', 'Stretch & Release', '1-on-1 Assisted Stretching', 'Restorative Stretch'],
    initials: 'AJ',
    colorClass: 'bg-purple-600 text-white',
  },
];
