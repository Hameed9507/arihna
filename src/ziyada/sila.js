// الحلقات ذات الصلة (النقطة ١٣): لكل حلقة حلقتان على الأكثر، بمعرّفها في EPS.
// تُعرض فقط إذا كانت الحلقة المرتبطة منشورة (ready)، والمولّد يتوقف إذا كتب معرّف غير موجود.
module.exports = {
  // أحكام الصلاة
  'shurut':   ['shurut-wudu', 'mubtilat'],
  'arkan':    ['wajibat', 'sifa'],
  'wajibat':  ['arkan', 'sahw'],
  'sunan':    ['sifa', 'wajibat'],
  'sahw':     ['wajibat', 'masbuq'],
  'mubtilat': ['shurut', 'akhta'],
  'akhta':    ['sifa', 'mubtilat'],
  'imam':     ['masbuq', 'jumuah'],
  'safar':    ['marid', 'qada'],
  'sifa':     ['arkan', 'adhkar'],
  'adhkar':   ['sifa', 'qiyam'],
  'marid':    ['safar', 'shurut-wudu'],
  'masbuq':   ['imam', 'sahw'],
  'qada':     ['nahy', 'masbuq'],
  'nahy':     ['qada', 'qiyam'],
  'qiyam':    ['nahy', 'adhkar'],
  'jumuah':   ['eidain', 'imam'],
  'eidain':   ['jumuah', 'istisqa'],
  'istisqa':  ['kusuf', 'eidain'],
  'kusuf':    ['istisqa', 'nahy'],
  'rawatib':  ['qiyam', 'safar'],
  'duha':     ['rawatib', 'qiyam'],
  'usra':     ['imam'],
  // مفتاح الصلاة: أحكام الطهارة
  'shurut-wudu': ['furud-wudu', 'shurut'],
  'furud-wudu':  ['sifat-wudu', 'shurut-wudu'],
  'sifat-wudu':  ['furud-wudu', 'sifa'],
  'nawaqid-wudu': ['shurut-wudu', 'mubtilat'],
  'mash-khuffayn': ['furud-wudu', 'nawaqid-wudu'],
};
