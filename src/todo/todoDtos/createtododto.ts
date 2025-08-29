import { IsString, IsNotEmpty, IsOptional, IsDateString, IsIn } from 'class-validator'

export class CreateTodoDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description:string;
  

    @IsIn(['low', 'high'])
    priority: 'low' | 'high';
  
    
    @IsDateString()
    proposedCompletionDate: Date;
  }