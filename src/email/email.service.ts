import { Injectable } from '@nestjs/common'
import { InjectQueue } from '@nestjs/bullmq'
import { Queue } from 'bullmq'
import { MailerService } from '@nestjs-modules/mailer'
@Injectable()
export class MailService {
    constructor(@InjectQueue('email') private emailQueue: Queue, private mailerService: MailerService) { }
    async addWelcomeMailToQueue(recipientEmail: string, username: string) {
        await this.emailQueue.add('welcomemail', {
            recipientEmail,
            username,
        }, {
            attempts: 3,
            backoff: {
                type: 'exponential',
                delay: 5000,
            },
        })
    }
    async sendWelcomeEmail(recipientEmail: string, username: string) {
        await this.mailerService.sendMail({
            to: recipientEmail,
            subject: 'Welcome to the Todo App!',
            html: `
          <h1>Hello, ${username}!</h1>
          <p>Welcome to our Todo application. We're excited to have you on board.</p>
          <p>You can now start managing your tasks and stay organized.</p>
          <p>Happy tasking!</p>
          <br>
          <p>The Todo App Team</p>
        `,
        });

    }

}