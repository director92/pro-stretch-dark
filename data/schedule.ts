import scheduleJson from './schedule.json';

export interface ScheduleClass {
  id: string;
  day: string;
  time: string;
  className: string;
  instructor: string;
  instructorId: string;
  category: 'pilates' | 'belly-dancing' | 'stretching' | 'massage';
  duration: number;
  spotsLeft: number;
  serviceId: string;
}

export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const schedule: ScheduleClass[] = scheduleJson as ScheduleClass[];

export const categoryColors: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  pilates: {
    bg: 'bg-green-50',
    border: 'border-sage',
    text: 'text-sage-dark',
    badge: 'bg-sage text-white',
  },
  'belly-dancing': {
    bg: 'bg-red-50',
    border: 'border-rose',
    text: 'text-rose-dark',
    badge: 'bg-rose text-white',
  },
  stretching: {
    bg: 'bg-amber-50',
    border: 'border-amber-500',
    text: 'text-amber-700',
    badge: 'bg-amber-500 text-white',
  },
  massage: {
    bg: 'bg-purple-50',
    border: 'border-purple-400',
    text: 'text-purple-700',
    badge: 'bg-purple-500 text-white',
  },
};

export const categoryLabels: Record<string, string> = {
  pilates: 'Pilates',
  'belly-dancing': 'Belly Dancing',
  stretching: 'Stretching',
  massage: 'Massage',
};

