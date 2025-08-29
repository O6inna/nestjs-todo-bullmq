import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Todocontroller } from './todo.controller';
import { Todoservice } from './todo.service';
import { Todo, TodoSchema } from './todo.model';
import { AuthModule } from '../auth/auth.module'
@Module({
  imports: [
    MongooseModule.forFeature([{ name: Todo.name, schema: TodoSchema }]),
    AuthModule
  ],
  controllers: [Todocontroller],
  providers: [Todoservice],
  
})
export class TodoModule {}