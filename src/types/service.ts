import type { ServiceType } from '@/utils/enum';

export interface ServiceProps {
  style?: 'secondary';
  name: string;
  quantity: number | string;
  price: number | string;
  type: ServiceType;
  show: boolean;
  showInput?: boolean;
  options?: string[];
}
