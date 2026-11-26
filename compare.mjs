function age(value, maximum, label) {
  if (!/^\d+$/.test(String(value)) || Number(value) < 10 || Number(value) > maximum) {
    throw new Error(label + ' must be a whole number from 10 to ' + maximum + '.');
  }
  return Number(value);
}

export function compare(guess, calibrated) {
  const predicted = age(guess, 70, 'Guess');
  const actual = age(calibrated, 85, 'Calibration');
  const difference = actual - predicted;
  const distance = Math.abs(difference);
  const bands = ['BULLSEYE', 'SO CLOSE!', 'SO CLOSE!', 'CLOSE CALL', 'CLOSE CALL'];
  return {predicted, actual, difference, distance, stamp: bands[distance] || 'FOOLED ME!', withinOneYear: distance <= 1};
}
