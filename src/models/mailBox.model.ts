import { UUIDV4 } from "sequelize";
import { Table, Column, Model, DataType } from "sequelize-typescript";
import { Status } from "utils/enums/mailBox.enums";

@Table({
  tableName: "mail_box",
  timestamps: true,
})
export default class MailBox extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    field: "orgId",
  })
  orgId!: string;

  @Column({
    type: DataType.STRING,
    defaultValue: UUIDV4,
    field: "email",
  })
  email!: string;

  @Column({
    type: DataType.STRING,
    defaultValue: UUIDV4,
    field: "name",
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    field: "password",
  })
  password!: string;

  @Column({
    type: DataType.ENUM(...Object.values(Status)),
    allowNull: false,
    field: "status",
  })
  status!: Status;

  @Column({
    type: DataType.STRING,
    allowNull: true,
    field: "oAuthToken",
  })
  oAuthToken!: string;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
    field: "otherMetadata",
  })
  otherMetadata!: JSON;

  @Column({
    type: DataType.STRING,
    defaultValue: UUIDV4,
    field: "ipAddress",
  })
  ipAddress!: string;

  @Column({
    type: DataType.STRING,
    defaultValue: UUIDV4,
    field: "adsPowerId",
  })
  adsPowerId!: string;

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
