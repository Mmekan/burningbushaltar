const SECRET = "REPLACE_WITH_A_LONG_RANDOM_STRING";

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  if (body.secret !== SECRET) return ContentService.createTextOutput("denied");
  const phone = body.phone;
  const sh = SpreadsheetApp.getActive().getSheetByName("Ablaze People");
  const values = sh.getDataRange().getValues();
  const exists = values.some((r, i) => i > 0 && r[1] === phone);
  if (!exists) {
    sh.appendRow([body.name, phone, new Date(), "web", body.consent === true]);
  }
  return ContentService.createTextOutput("ok");
}
