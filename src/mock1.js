function runTwice(cb) {
  cb('a');
  cb('b');
}

module.exports = { runTwice };