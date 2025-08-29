import  { Types } from 'mongoose'

export interface PlainItodo {
    title: string,
    description: string,
    priority: 'high' | 'low',
    proposedCompletionDate: Date,
    completed?: boolean,

}

export interface PopulatedUser {
    _id: Types.ObjectId;
    username: string;
    email: string;
}

export interface ITodo {
    _id: Types.ObjectId;
    title: string;
    priority: 'low' | 'high'; // Use a string literal union type for enums
    proposedCompletionDate: Date;
    complete: boolean;
    createdAt: Date;
    updatedAt: Date;
    // The owner field is now a fully populated user object, and it's capitalized
    Owner: PopulatedUser;
}