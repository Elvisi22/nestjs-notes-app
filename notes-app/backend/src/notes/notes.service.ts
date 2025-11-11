import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { CreateNoteDto } from './dto/create-note.dto';
import { Note } from './entities/note.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private notesRepository: Repository<Note>,
  ) {}

  create(dto: CreateNoteDto) {
    const note = this.notesRepository.create(dto);
    return this.notesRepository.save(note);
  }

  findAll() {
    return this.notesRepository.find();
  }

  async findOne(id: number) {
    const note = await this.notesRepository.findOneBy({ id });
    if (!note) throw new Error('Note not found');
    return note;
  }
  async update(id: number, dto: UpdateNoteDto) {
    await this.notesRepository.update(id, dto as any);
    return this.findOne(id);
  }

  async remove(id: number) {
    const note = await this.findOne(id);
    return this.notesRepository.remove(note);
  }
}
