import { UUIDV4 } from "sequelize";
import { Table, Column, Model, DataType } from "sequelize-typescript";
import { MailBoxType, Status } from "utils/enums/organization.enums";

@Table({
  tableName: "organizations",
  timestamps: true,
})
export default class Organization extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    field: "description",
  })
  description!: string;

  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: "userId",
  })
  userId!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  logo!: string;

  @Column({
    type: DataType.ENUM(...Object.values(MailBoxType)),
    allowNull: false,
    field: "mailBoxType",
  })
  mailBoxType!: MailBoxType;

  @Column({
    type: DataType.ENUM(...Object.values(Status)),
    allowNull: false,
  })
  status!: Status;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
    field: "createdAt",
  })
  createdAt!: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
    field: "updatedAt",
  })
  updatedAt!: Date;
}
