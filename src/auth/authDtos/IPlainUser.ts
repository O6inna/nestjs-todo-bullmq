import { Types } from 'mongoose'

export interface IPlainUser {
  _id: Types.ObjectId;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}