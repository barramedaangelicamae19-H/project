import "dotenv/config";
import path from "path";

export default {
  schema: path.join(__dirname, "schema.prisma"),
  datasource: {
    url: process.env.DATABASE_URL || "mysql://root:@localhost:3306/mydb",
  },
};