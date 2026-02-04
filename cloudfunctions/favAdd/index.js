const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event, context) => {
  const { openid } = cloud.getWXContext();
  const { placeId } = event;

  if (!placeId) return { code: 400, msg: 'placeId required' };

  const exists = await db.collection('favorites')
    .where({ openid, placeId })
    .get();

  if (exists.data.length > 0) {
    return { code: 200, msg: 'already favorited', data: { duplicated: true } };
  }

  const res = await db.collection('favorites').add({
    data: { openid, placeId, createdAt: db.serverDate() }
  });

  return { code: 200, msg: 'ok', data: { id: res._id } };
};