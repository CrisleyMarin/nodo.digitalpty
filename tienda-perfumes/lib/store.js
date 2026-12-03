const usarSheets = Boolean(
  process.env.GOOGLE_SHEET_ID &&
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
    process.env.GOOGLE_PRIVATE_KEY
);

module.exports = usarSheets ? require('./sheetsStore') : require('./jsonStore');
module.exports.modo = usarSheets ? 'google-sheets' : 'json-local';
