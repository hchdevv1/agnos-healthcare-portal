import { Module } from '@nestjs/common';
import { PayorController } from './payor.controller';
import { PayorService } from './payor.service';
import { PayorRepository } from './repositories/payor.repository';


@Module({
  controllers: [PayorController],
  providers: [PayorService, PayorRepository],
})
export class PayorModule {}



