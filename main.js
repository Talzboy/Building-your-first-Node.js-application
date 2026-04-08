const generateReport = require('./reportGenerator');

const studentName = 'Alice';
const studentScores = [12, 9, 14, 11];

const report = generateReport(studentName, studentScores);
console.log(report);
