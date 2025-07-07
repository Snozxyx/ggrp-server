import {BaseEntity, Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity()
export class MoneyChestEntity extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({type: 'float'})
    x: number;
    @Column({ type: 'float' })
    y: number;
    @Column({ type: 'float' })
    z: number;
    @Column({type: 'int'})
    d: number;
    @Column({type: 'int'})
    fraction: number;
    @Column({default: 0, type: 'int'})
    money: number;
    @Column({default: 0, type: 'int'})
    day_limit: number;
}
