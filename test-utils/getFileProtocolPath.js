const path = require('path');
const { pathToFileURL } = require('url');

function getFileProtocolPath(initialFilePath, dirname) {
  const absolutePath = path.resolve(dirname, initialFilePath);
  return pathToFileURL(absolutePath).href;
}

module.exports = { getFileProtocolPath };