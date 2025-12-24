import { UUIDV4 } from "sequelize";
import { Table, Column, Model, DataType } from "sequelize-typescript";
import { MailStage } from "utils/enums/mail.enums";

@Table({
  tableName: "mail",
  timestamps: true,
})
export default class Mail extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    field: "leadId",
  })
  leadId!: string;

  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    field: "mailBoxId",
  })
  mailBoxId!: string;

  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    field: "senderId",
  })
  senderId!: string;

  @Column({
    type: DataType.ENUM(...Object.values(MailStage)),
    field: "mailStage",
  })
  mailStage!: MailStage;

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
