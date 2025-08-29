import { Types } from 'mongoose'
export interface returnedUser {
    _id: Types.ObjectId;
    username: string;
    email: string;
    password?: string;
    __v?: number;
  }