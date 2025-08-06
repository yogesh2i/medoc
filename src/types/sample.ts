export interface SampleResponse {
  success: boolean;
  message?: string;
  data?: any;
  count?: number;
  error?: string;
}

export type SampleStatus = 'scheduled' | 'assigned' | 'collected' | 'delivered';
export type SampleType = 'blood' | 'urine' | 'tissue' | 'swab' | 'other';