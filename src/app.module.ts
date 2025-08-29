import { Module } from '@nestjs/common';

import { MongooseModule } from '@nestjs/mongoose'
import { AuthModule } from './auth/auth.module'
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TodoModule } from './todo/todo.module'
import { BullModule } from '@nestjs/bullmq'
@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }),
  BullModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => ({
      connection: {
        host: configService.get<string>('REDIS_HOST'),
        port: configService.get<number>('REDIS_PORT'),
      },
    }),
  }),
    AuthModule,
    TodoModule,
  MongooseModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => ({
      uri:
        configService.get<string>('MONGO_URI')
      ,
    }),
  }),
  ],

})
export class AppModule { }
