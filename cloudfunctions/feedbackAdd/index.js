const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event, context) => {
  const { openid } = cloud.getWXContext();
  const { content, contact } = event;

  if (!content || !String(content).trim()) {
    return { code: 400, msg: 'content required' };
  }

  const res = await db.collection('feedback').add({
    data: {
      openid,
      content: String(content).trim(),
      contact: contact ? String(contact).trim() : '',
      createdAt: db.serverDate()
    }
  });

  return { code: 200, msg: 'ok', data: { id: res._id } };
};