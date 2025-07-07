import {BaseEntity, Column, Entity, PrimaryGeneratedColumn} from "typeorm";


@Entity()
export class BusinessTaxLogEntity extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'int'})
    userId: number

    @Column({type: 'int'})
    businessId: number

    @Column({type: 'int'})
    money: number

    @Column({type: 'int'})
    time: number
}