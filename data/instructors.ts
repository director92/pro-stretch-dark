import instructorsJson from './instructors.json';

export interface Instructor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  services: string[];
  initials: string;
  colorClass: string;
}

export const instructors: Instructor[] = instructorsJson as Instructor[];
