import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectModel } from '@nestjs/mongoose'
import { User } from './user.model'
import { Model } from 'mongoose'
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './authDtos/CreateUserDto'
import { LoginDto } from './authDtos/LoginUser'
import { IUser } from './authDtos/IUser'
import { returnedUser } from './authDtos/returnedUser'
import { UserService } from './userservice'
import { IPlainUser } from './authDtos/IPlainUser'
import { MailService } from '../email/email.service'

@Injectable()
export class Authservice {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
        private jwtService: JwtService,
        private userService: UserService,
        private mailService: MailService
    ) { }

    async registeruser(createUserDto: IUser) {

        const existingUser = await this.userService.findOne(createUserDto)
        if (existingUser) {
            throw new ConflictException('Email already in use');
        }
        const { email, username, password } = createUserDto
        const hashedPassword = await bcrypt.hash(password, 10)
        const createdUser = await this.userModel.create({ email, username, password: hashedPassword })

        // adding the welcome mal to queue should happen before returning message to client
        await this.mailService.addWelcomeMailToQueue(email, username)
        return { message: 'User registered successfully' }
    }

    async loginUser(user: Partial<IPlainUser>) {

        const payload = { sub: user._id, email: user.email }
        const token = await this.jwtService.signAsync(payload)
        return { accesstoken: token }
    }

    async validateUser(email: string, password: string) {
        const user = await this.userModel.findOne({ email })
        if (!user) return null
        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if (!isPasswordMatch) return null
        return await this.userModel.findById(user._id).select('-password')
    }
}