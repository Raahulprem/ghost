import { UUIDV4 } from "sequelize";
import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({
  tableName: "context",
  timestamps: true,
})
export default class Context extends Model {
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
    type: DataType.TEXT,
    allowNull: false,
    field: "context",
  })
  context!: string;

  @Column({
    type: DataType.INTEGER,
    field: "mailStage",
  })
  mailStage!: number;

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
