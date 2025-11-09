import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateRolDto {
  
  @IsString({ message: 'El rol debe ser una cadena de texto.' })
  @IsNotEmpty({ message: 'El campo rol no puede estar vacío.' })
  @MaxLength(15, { message: 'El rol no puede tener más de 15 caracteres.' })
  rol: string;
}