import { BadRequestException, Injectable } from '@nestjs/common';

export interface Album {
  id: number;
  title: string;
}

@Injectable()
export class ItemsService {
  private readonly albums: Album[] = [];
  private nextId = 1;

  findAll(): Album[] {
    return this.albums;
  }

  create(title: unknown): Album {
    const name = typeof title === 'string' ? title.trim().replace(/\s+/g, ' ') : '';
    if (!name) {
      throw new BadRequestException('Укажите название альбома');
    }

    const album: Album = { id: this.nextId++, title: name };
    this.albums.push(album);
    return album;
  }
}
