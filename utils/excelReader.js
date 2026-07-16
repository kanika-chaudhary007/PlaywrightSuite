// utils/excelReader.js
// Excel file reader utility for BOS test data
// Uses ExcelJS (same as BOS_playwrite) for compatibility

const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

/**
 * Excel File Reader utility
 * Provides methods to read Excel files and extract test data
 */
class ExcelFileReader {
  /**
   * Get test data from Excel file for data-driven tests (similar to @DataProvider in TestNG)
   * 
   * @param {string} filePath - Full path to Excel file (.xlsx)
   * @param {string} sheetName - Name of the sheet to read
   * @param {string} methodName - Method name to filter rows (filters by TEST_CASE_NAME column)
   *                              If empty string '', returns all rows
   * @returns {Promise<Array<Object>>} Array of objects, each representing a test data row
   */
  static async getDataForDataProvider(filePath, sheetName, methodName) {
    const workbook = new ExcelJS.Workbook();
    const fullPath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
    
    try {
      await workbook.xlsx.readFile(fullPath);
    } catch (error) {
      // Try with .xls extension if .xlsx fails
      if (fullPath.endsWith('.xlsx')) {
        const xlsPath = fullPath.replace('.xlsx', '.xls');
        if (fs.existsSync(xlsPath)) {
          await workbook.xlsx.readFile(xlsPath);
        } else {
          throw new Error(`File not found: ${fullPath}`);
        }
      } else {
        throw error;
      }
    }
    
    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found in file ${fullPath}`);
    }

    const data = [];
    const headers = [];
    
    // Read headers from first row
    worksheet.getRow(1).eachCell({ includeEmpty: true }, (cell, colNumber) => {
      headers[colNumber] = cell.value ? cell.value.toString().trim() : '';
    });

    // Read data rows
    for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber++) {
      const row = worksheet.getRow(rowNumber);
      const rowData = {};
      let isEmpty = true;

      row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        const header = headers[colNumber];
        if (header) {
          let value = cell.value;
          // Handle rich text objects from ExcelJS
          if (value && typeof value === 'object') {
            if (value.richText) {
              value = value.richText.map(part => part.text || '').join('');
            } else if (value.text) {
              value = value.text;
            } else if (value.result !== undefined) {
              value = value.result;
            }
          }
          rowData[header] = value !== null && value !== undefined ? String(value).trim() : '';
          if (rowData[header]) isEmpty = false;
        }
      });

      // Filter by method name if TEST_CASE_NAME or METHOD_NAME column exists
      const testCaseName = rowData['TEST_CASE_NAME'] || rowData['METHOD_NAME'] || '';
      if (isEmpty) continue;
      
      // If methodName is provided, filter rows matching the method name
      if (methodName && testCaseName && !testCaseName.toLowerCase().includes(methodName.toLowerCase())) {
        continue;
      }

      // Check if row should be executed (EXECUTE column)
      const execute = rowData['EXECUTE'] || rowData['Execute'] || 'Y';
      if (execute.toUpperCase() === 'N' || execute.toUpperCase() === 'NO') {
        continue;
      }

      data.push(rowData);
    }

    return data;
  }

  /**
   * Streaming variant of getDataForDataProvider, bounded to a max row/column range.
   * Use this for workbooks where a sheet's used-range is bloated far beyond its real data
   * (e.g. formatted out to Excel's max row count) — the plain readFile()-based methods above
   * load the entire sheet into memory before any row filtering happens, which can OOM on such files.
   * This reads row-by-row via ExcelJS's stream API and stops once maxRow is passed, so the
   * bloated tail of the sheet is never parsed.
   *
   * @param {string} filePath - Full path to Excel file (.xlsx)
   * @param {string} sheetName - Name of the sheet to read
   * @param {string} methodName - Filter rows by TEST_CASE_NAME/METHOD_NAME column ('' = all rows)
   * @param {{maxRow?: number, maxCol?: number}} [options] - Row/column cap (defaults: 500 rows, 60 cols)
   * @returns {Promise<Array<Object>>} Array of objects, each representing a test data row
   */
  static async getDataForDataProviderBounded(filePath, sheetName, methodName, options = {}) {
    const { maxRow = 500, maxCol = 60 } = options;
    const fullPath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);

    if (!fs.existsSync(fullPath)) {
      throw new Error(`File not found: ${fullPath}`);
    }

    const workbookReader = new ExcelJS.stream.xlsx.WorkbookReader(fullPath, {
      worksheets: 'emit',
      sharedStrings: 'cache',
      styles: 'ignore',
      hyperlinks: 'ignore',
    });

    const headers = [];
    const data = [];

    for await (const worksheetReader of workbookReader) {
      if (worksheetReader.name !== sheetName) {
        continue;
      }

      for await (const row of worksheetReader) {
        if (row.number > maxRow) {
          break;
        }

        if (row.number === 1) {
          row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
            if (colNumber <= maxCol) {
              headers[colNumber] = cell.value ? cell.value.toString().trim() : '';
            }
          });
          continue;
        }

        const rowData = {};
        let isEmpty = true;

        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
          if (colNumber > maxCol) return;
          const header = headers[colNumber];
          if (!header) return;

          let value = cell.value;
          if (value && typeof value === 'object') {
            if (value.richText) {
              value = value.richText.map(part => part.text || '').join('');
            } else if (value.text) {
              value = value.text;
            } else if (value.result !== undefined) {
              value = value.result;
            }
          }
          rowData[header] = value !== null && value !== undefined ? String(value).trim() : '';
          if (rowData[header]) isEmpty = false;
        });

        if (isEmpty) continue;

        const testCaseName = rowData['TEST_CASE_NAME'] || rowData['METHOD_NAME'] || '';
        if (methodName && testCaseName && !testCaseName.toLowerCase().includes(methodName.toLowerCase())) {
          continue;
        }

        const execute = rowData['EXECUTE'] || rowData['Execute'] || 'Y';
        if (execute.toUpperCase() === 'N' || execute.toUpperCase() === 'NO') {
          continue;
        }

        data.push(rowData);
      }

      // Found and processed the target sheet — stop consuming the stream so the
      // remaining (potentially bloated) sheets in the workbook are never parsed.
      break;
    }

    if (headers.length === 0) {
      throw new Error(`Sheet "${sheetName}" not found (or has no header row) in file ${fullPath}`);
    }

    return data;
  }

  /**
   * Get data for a specific row number
   * @param {string} columnName - Column name
   * @param {number} rowNumber - Row number
   * @param {string} sheetName - Sheet name
   * @param {string} filePath - File path
   * @returns {Promise<string>} Cell value
   */
  static async getData(columnName, rowNumber, sheetName, filePath) {
    const workbook = new ExcelJS.Workbook();
    const fullPath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
    
    await workbook.xlsx.readFile(fullPath);
    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found`);
    }

    const headers = [];
    worksheet.getRow(1).eachCell({ includeEmpty: true }, (cell, colNumber) => {
      headers[colNumber] = cell.value ? cell.value.toString().trim() : '';
    });

    const colNumber = headers.findIndex(h => h === columnName) + 1;
    if (colNumber === 0) {
      throw new Error(`Column "${columnName}" not found`);
    }

    const cell = worksheet.getRow(rowNumber).getCell(colNumber);
    return cell.value ? cell.value.toString().trim() : '';
  }

  /**
   * Get serial numbers from a column
   * @param {string} columnName - Column name
   * @param {string} sheetName - Sheet name
   * @param {string} filePath - File path
   * @returns {Promise<Array<string>>} Array of serial numbers
   */
  static async getSerialNo(columnName, sheetName, filePath) {
    const workbook = new ExcelJS.Workbook();
    const fullPath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
    
    await workbook.xlsx.readFile(fullPath);
    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found`);
    }

    const serialNos = [];
    const headers = [];
    worksheet.getRow(1).eachCell({ includeEmpty: true }, (cell, colNumber) => {
      headers[colNumber] = cell.value ? cell.value.toString().trim() : '';
    });

    const colNumber = headers.findIndex(h => h === columnName) + 1;
    if (colNumber === 0) {
      throw new Error(`Column "${columnName}" not found`);
    }

    for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber++) {
      const cell = worksheet.getRow(rowNumber).getCell(colNumber);
      if (cell.value) {
        serialNos.push(cell.value.toString().trim());
      }
    }

    return serialNos;
  }

  /**
   * Get row count for a sheet
   * @param {string} sheetName - Sheet name
   * @param {string} filePath - File path
   * @returns {Promise<number>} Row count
   */
  static async getCount(sheetName, filePath) {
    const workbook = new ExcelJS.Workbook();
    const fullPath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
    
    await workbook.xlsx.readFile(fullPath);
    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found`);
    }

    return worksheet.rowCount - 1; // Exclude header row
  }

  /**
   * Get script classes from Excel
   * @param {string} columnName - Column name
   * @param {string} sheetName - Sheet name
   * @param {string} filePath - File path
   * @param {string} suiteName - Suite name
   * @param {string} colSuite - Suite column name
   * @param {string} colExecutable - Executable column name
   * @param {string} flag - Flag value
   * @returns {Promise<Array<string>>} Array of script class names
   */
  static async getScript(columnName, sheetName, filePath, suiteName, colSuite, colExecutable, flag) {
    const workbook = new ExcelJS.Workbook();
    const fullPath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
    
    await workbook.xlsx.readFile(fullPath);
    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found`);
    }

    const scripts = [];
    const headers = [];
    worksheet.getRow(1).eachCell({ includeEmpty: true }, (cell, colNumber) => {
      headers[colNumber] = cell.value ? cell.value.toString().trim() : '';
    });

    const suiteCol = headers.findIndex(h => h === colSuite) + 1;
    const execCol = headers.findIndex(h => h === colExecutable) + 1;
    const scriptCol = headers.findIndex(h => h === columnName) + 1;

    for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber++) {
      const row = worksheet.getRow(rowNumber);
      const suiteValue = row.getCell(suiteCol).value ? row.getCell(suiteCol).value.toString().trim() : '';
      const execValue = row.getCell(execCol).value ? row.getCell(execCol).value.toString().trim() : '';
      const scriptValue = row.getCell(scriptCol).value ? row.getCell(scriptCol).value.toString().trim() : '';

      if (suiteValue === suiteName && execValue === flag && scriptValue) {
        scripts.push(scriptValue);
      }
    }

    return scripts;
  }
}

module.exports = ExcelFileReader;
