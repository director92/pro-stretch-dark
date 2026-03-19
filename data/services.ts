import servicesJson from './services.json';

export interface Service {
  id: string;
  name: string;
  category: 'group' | 'private' | 'dance';
  description: string;
  duration: number;
  instructors: string[];
  price: number;
  icon: string;
}

export const services: Service[] = servicesJson as Service[];

