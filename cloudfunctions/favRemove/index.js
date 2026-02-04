const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event, context) => {
  const { openid } = cloud.getWXContext();
  const { placeId } = event;

  if (!placeId) return { code: 400, msg: 'placeId required' };

  await db.collection('favorites').where({ openid, placeId }).remove();
  return { code: 200, msg: 'ok' };
};