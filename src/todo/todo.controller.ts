import {
    Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus,
    Request,
    UseGuards,
    Get, 
    Patch, 
    Param,
    Delete
} from '@nestjs/common';
import { Todoservice } from './todo.service'
import { CreateTodoDto } from './todoDtos/createtododto'
import { CurrentUser } from '../auth/strategies/Decorators/currentuserdecorator'
import { IPlainUser } from '../auth/authDtos/IPlainUser'
import { AuthGuard } from '@nestjs/passport'
import {JwtAuthGuard} from '../auth/strategies/jwtguard'
import { Types } from 'mongoose'
@UseGuards(JwtAuthGuard)
@Controller('todos')
export class Todocontroller {
    constructor(private todoservice: Todoservice) { }
    @Post()
    async create(@Body() createtododto: CreateTodoDto, @CurrentUser() user: IPlainUser) {
        return this.todoservice.CreateTodo(createtododto, user._id)
    }
   
    @Get()
    async GetallTodos(@CurrentUser() user: IPlainUser) {
        return this.todoservice.GetAllTodos(user._id)
    }

    @Patch(':id/complete')
    async MarkasComplete(@Param('id') id:string){
        return this.todoservice.markTodoAsComplete(id)
    }

    @Delete(':id/deleteTodo')
    async DeleteTodo(@Param('id') id:string){
        return this.todoservice.deleteTodo(id)
    }
}