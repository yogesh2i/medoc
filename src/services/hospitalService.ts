import { Hospital, IHospital } from '../models/Hospital';

export interface CreateHospitalData {
  name: string;
  code: string;
  address: string;
  phone: string;
  email: string;
}

export class HospitalService {
  
  static async createHospital(hospitalData: CreateHospitalData): Promise<IHospital> {
    const hospital = new Hospital(hospitalData);
    return await hospital.save();
  }

  static async getAllHospitals(): Promise<IHospital[]> {
    return await Hospital.find({ isActive: true }).select('-__v');
  }

  static async getHospitalById(id: string): Promise<IHospital | null> {
    return await Hospital.findById(id).select('-__v');
  }
}