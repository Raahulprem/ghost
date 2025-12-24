import { UUIDV4 } from "sequelize";
import { Table, Column, Model, DataType } from "sequelize-typescript";
import { Lead_Status } from "utils/enums/lead.enums";

@Table({
  tableName: "lead",
  timestamps: true,
})
export default class Lead extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    field: "campaignId",
  })
  campaignId!: string;

  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    field: "mailBoxId",
  })
  mailBoxId!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
    field: "legacyId",
  })
  legacyId!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    field: "email",
  })
  email!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    field: "name",
  })
  name!: string;

  @Column({
    type: DataType.ENUM(...Object.values(Lead_Status)),
    field: "leadStatus",
  })
  leadStatus!: Lead_Status;

  @Column({
    type: DataType.JSON,
    allowNull: true,
    field: "meta",
  })
  meta!: Record<string, any> | null;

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
