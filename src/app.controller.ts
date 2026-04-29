import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {

  @EventPattern('user.created')
  handleUserCreated(
    @Payload() data: any
  ) {
    console.log('Sending data ===>', data)
  }
}
