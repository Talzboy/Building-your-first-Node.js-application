function generateReport(name, scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    throw new Error('scores must be a non-empty array of numbers');
  }

  const sum = scores.reduce((total, score) => total + score, 0);
  const average = sum / scores.length;
  const status = average >= 10 ? 'Pass' : 'Fail';

  return [
    '--- Student Report ---',
    `Name: ${name}`,
    `Scores: ${scores.join(', ')}`,
    `Average: ${average.toFixed(2)}`,
    `Status: ${status}`,
  ].join('\n');
}

module.exports = generateReport;
