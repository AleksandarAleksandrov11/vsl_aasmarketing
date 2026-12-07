/**
 * AAS Marketing · Solicitudes de la landing vsl.aasmarketing.com
 *
 * Recibe cada solicitud desde /api/lead (Vercel), la añade como fila al Sheet
 * y avisa por correo a aaswebmarketing@gmail.com.
 *
 * Columnas, en este orden y nada más:
 * Fecha | Nombre | WhatsApp | Necesita | Negocio | Perfil | Enlace al perfil |
 * utm_source | utm_medium | utm_campaign | Página | Inversión al mes
 *
 * "Inversión al mes" (columna L) se añadió en diciembre de 2026, al final para
 * no mover las columnas que ya había. Si el Sheet ya tiene datos, el script
 * escribe solo esa cabecera en L1 la primera vez que llega una solicitud.
 *
 * En el Sheet nunca se guardan fbclid, fbc, fbp, event_id ni ningún ID de Meta.
 * Pasos de instalación: apps-script/README.md
 */

var HEADERS = ['Fecha', 'Nombre', 'WhatsApp', 'Necesita', 'Negocio', 'Perfil', 'Enlace al perfil', 'utm_source', 'utm_medium', 'utm_campaign', 'Página', 'Inversión al mes'];
var EMAIL_TO = 'aaswebmarketing@gmail.com';
var SHEET_NAME = ''; // vacío = la primera pestaña del Sheet
var DEDUPE_DAYS = 8; // el navegador del visitante reintenta un envío hasta 7 días

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'json' });
  }

  var secret = PropertiesService.getScriptProperties().getProperty('SHEET_SECRET');
  if (!secret || data.secret !== secret) return json_({ ok: false, error: 'secret' });

  var lead = data.lead || {};
  // Huella de cada envío ya guardado, fuera del Sheet (en las propiedades del
  // script, no en una celda): así un reintento días después no duplica la fila.
  var props = PropertiesService.getScriptProperties();
  var key = data.dedupe ? 'lead_' + String(data.dedupe).slice(0, 64) : '';
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return json_({ ok: false, error: 'lock' });
  }
  try {
    // Si llega otra vez un envío que ya se guardó, no se duplica la fila ni el correo.
    if (key && props.getProperty(key)) return json_({ ok: true, duplicate: true });
    var sheet = getSheet_();
    ensureHeaders_(sheet);
    sheet.appendRow([
      new Date(),
      text_(lead.nombre),
      text_(lead.whatsapp),
      text_(lead.necesita),
      text_(lead.negocio),
      text_(lead.perfil),
      text_(lead.perfil_url),
      text_(lead.utm_source),
      text_(lead.utm_medium),
      text_(lead.utm_campaign),
      text_(lead.pagina),
      text_(lead.inversion)
    ]);
    if (key) props.setProperty(key, String(new Date().getTime()));
    forgetOld_(props);
  } finally {
    lock.releaseLock();
  }

  try {
    sendMail_(lead);
  } catch (err) {
    console.error('No se pudo enviar el correo: ' + err);
  }
  return json_({ ok: true });
}

/** Borra las huellas de más de DEDUPE_DAYS días (nunca toca SHEET_SECRET). */
function forgetOld_(props) {
  var limit = new Date().getTime() - DEDUPE_DAYS * 24 * 3600 * 1000;
  var all = props.getProperties();
  for (var k in all) {
    if (k.indexOf('lead_') === 0 && Number(all[k]) < limit) props.deleteProperty(k);
  }
}

/** Abrir la URL de la implementación en el navegador debe mostrar {"ok":true}. */
function doGet() {
  return json_({ ok: true, service: 'aas-leads' });
}

/** Ejecútala una vez desde el editor para dar permisos (Sheets y correo). */
function probar() {
  var props = PropertiesService.getScriptProperties();
  var secret = props.getProperty('SHEET_SECRET');
  if (!secret) throw new Error('Falta SHEET_SECRET en Configuración del proyecto > Propiedades del script.');
  var res = doPost({ postData: { contents: JSON.stringify({
    secret: secret,
    dedupe: 'prueba-' + new Date().getTime(),
    lead: {
      nombre: 'PRUEBA',
      whatsapp: '+34600000000',
      necesita: 'Las dos (redes y Meta Ads)',
      negocio: 'Salud y bienestar',
      inversion: 'Entre 300 y 600 €',
      perfil: '@prueba',
      perfil_url: 'https://www.instagram.com/prueba/',
      utm_source: 'prueba',
      utm_medium: 'prueba',
      utm_campaign: 'prueba',
      pagina: 'https://vsl.aasmarketing.com/'
    }
  }) } });
  console.log(res.getContent());
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.getRange('A:A').setNumberFormat('dd/mm/yyyy hh:mm');
    return;
  }
  // Sheet con datos de antes: solo se escriben las cabeceras que falten al
  // final de la fila 1 (nunca se mueve ni se sobrescribe ninguna columna).
  var have = sheet.getLastColumn();
  if (have < HEADERS.length) {
    var missing = HEADERS.slice(have);
    sheet.getRange(1, have + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
  }
}

/** Texto seguro para el Sheet: evita fórmulas (=, +, -, @) y fuerza texto. */
function text_(value) {
  var s = String(value == null ? '' : value).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function sendMail_(lead) {
  var digits = String(lead.whatsapp || '').replace(/\D/g, '');
  var wa = digits ? 'https://wa.me/' + digits : '';
  var subject = 'Nuevo lead: ' + (lead.nombre || 'Sin nombre') + ' · ' + (lead.necesita || '') + ' · ' + (lead.perfil || '');
  var rows = [
    ['Nombre', esc_(lead.nombre)],
    ['WhatsApp', wa ? '<a href="' + wa + '">' + esc_(lead.whatsapp) + '</a> (pulsa para escribirle)' : esc_(lead.whatsapp)],
    ['Necesita', esc_(lead.necesita)],
    ['A qué se dedica', esc_(lead.negocio)],
    ['Inversión al mes', esc_(lead.inversion)],
    ['Perfil', lead.perfil_url ? '<a href="' + esc_(lead.perfil_url) + '">' + esc_(lead.perfil) + '</a>' : esc_(lead.perfil)],
    ['utm_source', esc_(lead.utm_source)],
    ['utm_medium', esc_(lead.utm_medium)],
    ['utm_campaign', esc_(lead.utm_campaign)],
    ['Página', esc_(lead.pagina)]
  ];
  var html = '<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">'
    + rows.map(function (r) { return '<tr><td style="color:#6d6d75">' + r[0] + '</td><td><b>' + (r[1] || '') + '</b></td></tr>'; }).join('')
    + '</table>';
  var body = [
    'Nombre: ' + (lead.nombre || ''),
    'WhatsApp: ' + (lead.whatsapp || '') + (wa ? ' · ' + wa : ''),
    'Necesita: ' + (lead.necesita || ''),
    'A qué se dedica: ' + (lead.negocio || ''),
    'Inversión al mes: ' + (lead.inversion || ''),
    'Perfil: ' + (lead.perfil || '') + (lead.perfil_url ? ' · ' + lead.perfil_url : ''),
    'utm_source: ' + (lead.utm_source || ''),
    'utm_medium: ' + (lead.utm_medium || ''),
    'utm_campaign: ' + (lead.utm_campaign || ''),
    'Página: ' + (lead.pagina || '')
  ].join('\n');
  MailApp.sendEmail({ to: EMAIL_TO, subject: subject, body: body, htmlBody: html, name: 'Landing AAS Marketing' });
}

function esc_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
