import {BaseEntity, Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity()
export class BusinessClientsRatingEntity extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'varchar'})
    itemName: string

    @Column({type: 'int'})
    count: number

    @Column({type: 'int'})
    businessId: number

    @Column({type: 'int'})
    money: number

    @Column({type: 'int'})
    userId: number

    @Column({type: 'int'})
    time: number
}