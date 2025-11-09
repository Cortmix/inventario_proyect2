import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRolDto } from './dto/create-rol.dto';
import { UpdateRolDto } from './dto/update-rol.dto';
import { Rol } from './entities/rol.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class RolService {

  constructor(
        @InjectRepository(Rol)
        private rolRepository: Repository<Rol>,
  ) {}

  async create(createRolDto: CreateRolDto) {
    try {
      const rolNew = this.rolRepository.create(createRolDto);
      return await this.rolRepository.save(rolNew);
    } catch (error) {
      
      if (error.code === '23505') {
        throw new ConflictException(`El Rol "${createRolDto.rol}" ya existe.`);
      }
      throw error;
    }
  }

  async findAll() {
    const dato = await this.rolRepository.find();
    return dato;
  }

  findOne(id: number) {
    return `This action returns a #${id} rol`;
  }

  async update(id: number, updateRolDto: UpdateRolDto) {
    const dato = await this.rolRepository.findOne( {where: {id}});
    if (!dato) {
        throw new NotFoundException(`Genero con id ${id} no encontrado`);
    }
    Object.assign(dato, updateRolDto);
    return await this.rolRepository.save(dato);
  }

  remove(id: number) {
    return `This action removes a #${id} rol`;
  }
}
