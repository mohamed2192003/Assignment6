const mysql = require("mysql");
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "assignment6",
    port: 3306,
});
connection.connect((err) => {
    if (err) {
        console.error("Error connecting to the database:", err);
        return;
    }else{
        console.log("Database connected successfully");
        
    }
})
module.exports = connection;