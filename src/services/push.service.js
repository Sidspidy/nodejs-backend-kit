import admin from "firebase-admin";

export const sendPushNotification = async (token, payload) => {
  return admin.messaging().sendToDevice(token, payload);
};
