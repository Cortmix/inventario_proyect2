import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolModule } from './rol/rol.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',              
      host: 'localhost',            
      port: 5432,                  
      username: 'postgres',        
      password: 'ahri08',     
      database: 'inventario',
      
      // CONFIGURACIÓN CLAVE PARA ENTIDADES
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // Busca archivos .entity.ts o .entity.js 
      synchronize: true,             // ¡Usar SOLO en desarrollo! Crea tablas automáticamente.
    }),
    RolModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
