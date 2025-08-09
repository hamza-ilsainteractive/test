import { DeepPartial, FindOptionsWhere, Repository, ObjectLiteral } from 'typeorm';

export abstract class AbstractRepository<T extends ObjectLiteral> {
  protected constructor(protected readonly ormRepository: Repository<T>) {}

  create(data: DeepPartial<T>): T {
    return this.ormRepository.create(data);
  }

  async save(entity: T): Promise<T> {
    return this.ormRepository.save(entity);
  }

  async findOne(where: FindOptionsWhere<T>): Promise<T | null> {
    return this.ormRepository.findOne({ where });
  }

  async findById(id: any): Promise<T | null> {
    // @ts-ignore
    return this.ormRepository.findOne({ where: { id } });
  }

  async remove(entity: T): Promise<T> {
    return this.ormRepository.remove(entity);
  }
}


