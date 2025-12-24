import { Sequelize } from "sequelize-typescript";
import User from "../src/models/user.model";
import Organization from "models/organization.model";
import Campaign from "models/campaign.model";
import MailBox from "models/mailBox.model";
import Mail from "models/mail.model";
import Lead from "models/lead.model";
import Context from "models/context.model";

const sequelize = new Sequelize({
  dialect: "postgres",
  host: "localhost",
  username: "postgres",
  password: "password",
  database: "ghost_dev_db",
  models: [User, Organization, Campaign, MailBox, Lead, Context],
  port: 5432,
});

// Test the connection
sequelize
  .authenticate()
  .then(() => console.log("Connection has been established successfully."))
  .catch((err) => console.error("Unable to connect to the database:", err));

const runDBSync = () => {
  sequelize
    .sync({ force: false, alter: false })
    .then(() => {
      console.log("Database connected successfully.");
    })
    .catch((err) => {
      console.error("Unable to connect to the database:", err);
    });
};

export default runDBSync;
