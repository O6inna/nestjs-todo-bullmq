import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { MailService } from './email.service';
import { MailProcessor } from './welcomeEmail.processor';
import { MailerModule } from '@nestjs-modules/mailer'
import { ConfigModule, ConfigService } from '@nestjs/config'
@Module({
    imports: [
      BullModule.registerQueue({
        name: 'email',
      }),
      
      MailerModule.forRootAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: async (configService: ConfigService) => ({
          transport: {
            host: configService.get<string>('MAIL_HOST'),
            port: configService.get<number>('MAIL_PORT'),
            secure: configService.get<string>('MAIL_ENCRYPTION') === 'ssl',
            auth: {
              user: configService.get<string>('MAIL_USERNAME'),
              pass: configService.get<string>('MAIL_PASS'),
            },
          },
          defaults: {
            from: `"${configService.get<string>('MAIL_FROM_NAME')}" <${configService.get<string>('MAIL_FROM_ADDRESS')}>`,
          },
        }),
    }),
    ],
    providers: [MailService, MailProcessor],
    exports: [MailService],
  })
  export class EmailModule {}