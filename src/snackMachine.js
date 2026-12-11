// REAL CODE (snackMachine.js)
function buyTwoSnacks(checkCard) {    // <-- 'checkCard' is the placeholder for the machine
  const money = checkCard();          // <-- It calls the machine here
  if (money) {
    return 'Two snacks dropped';
  } else {
    return 'Not enough money';
  }
}

module.exports = { buyTwoSnacks };