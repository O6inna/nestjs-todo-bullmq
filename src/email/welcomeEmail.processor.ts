import { Processor, WorkerHost } from '@nestjs/bullmq'
import { MailService } from './email.service'
import { Job, tryCatch } from 'bullmq'

@Processor('email')
export class MailProcessor extends WorkerHost {
constructor(private mailService:MailService){
    super()
}

async process(job:Job){
    const { recipientEmail, username } = job.data
try {
    console.log('sending mail now')
    await this.mailService.sendWelcomeEmail(recipientEmail, username)
    console.log('email sent to user')
} catch (error) {
    console.error('failed to send mail')
}

}


}
