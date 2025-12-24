import { UUIDV4 } from "sequelize";
import { Table, Column, Model, DataType } from "sequelize-typescript";
import { Status } from "utils/enums/campaign.enums";

@Table({
  tableName: "campaign",
  timestamps: true,
})
export default class Campaign extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    field: "orgId", // Specifies database column name
  })
  orgId!: string;

  @Column({
    type: DataType.STRING,
    field: "name",
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    field: "companyName",
  })
  companyName!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    field: "followUpFrequency",
  })
  followUpFrequency!: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "noOfRounds",
  })
  noOfRounds!: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "dailyNoOfSchedules",
  })
  dailyNoOfSchedules!: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "mailsPerSchedule",
  })
  mailsPerSchedule!: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "gapBetweenSchedule",
  })
  gapBetweenSchedule!: number; // in hours

  @Column({
    type: DataType.TIME,
    allowNull: false,
    field: "startDate",
  })
  startDate!: Date;

  @Column({
    type: DataType.TIME,
    allowNull: false,
    field: "endDate",
  })
  endDate!: Date;

  @Column({
    type: DataType.ENUM(...Object.values(Status)),
    allowNull: false,
    field: "status",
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
    field: "updated_at",
  })
  updatedAt!: Date;
}
