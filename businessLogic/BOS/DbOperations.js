// Business Logic: DbOperations
// Converted from: src/main/java/com/bos/businessLogic/DbOperations.java

const mysql = require('mysql2/promise');

class DbOperations {
  constructor(page) {
    this.page = page;
  }

  /**
   * @deprecated
   */
  async getSelectQuery(strQuery, userNameDB, pwdTestDB, portNo, portTestDB) {
    let value = '';
    let connection = null;
    let statement = null;
    let result = null;
    const dbUrl = `mysql://${portTestDB}:${portNo}/property`;

    try {
      console.log('Creating Connection');
      console.log(`OOOOOOOOOOO----====${dbUrl}----${userNameDB}-----${pwdTestDB}`);
      try {
        connection = await mysql.createConnection({
          host: portTestDB,
          port: parseInt(portNo),
          database: 'property',
          user: userNameDB,
          password: pwdTestDB
        });
      } catch (e) {
        console.log(e);
      }
      const [rows] = await connection.execute(strQuery);
      if (rows && rows.length > 0) {
        // Get the first column value from the first row
        const firstRow = rows[0];
        const firstColumnName = Object.keys(firstRow)[0];
        value = String(firstRow[firstColumnName]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      await this.closeResources(connection);
    }
    return value;
  }

  async closeResources(connection) {
    try {
      if (connection) {
        await connection.end();
      }
    } catch (e) {
      console.error(e);
    }
  }
}

module.exports = DbOperations;
