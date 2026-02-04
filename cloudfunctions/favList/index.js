const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event, context) => {
  const { openid } = cloud.getWXContext();

  const res = await db.collection('favorites')
    .where({ openid })
    .orderBy('createdAt', 'desc')
    .get();

  return { code: 200, msg: 'ok', data: res.data };
};