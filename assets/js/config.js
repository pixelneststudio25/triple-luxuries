// FILL THESE IN (see SETUP.md). Until then the public site keeps using the built-in sample products.
export const firebaseConfig={apiKey:'YOUR_API_KEY',authDomain:'YOUR_PROJECT_ID.firebaseapp.com',projectId:'YOUR_PROJECT_ID',appId:'YOUR_APP_ID'};
export const cloudinary={cloudName:'YOUR_CLOUD_NAME',uploadPreset:'YOUR_UNSIGNED_PRESET'};
export const adminEmails=['simisola937@gmail.com']; // cosmetic only: real protection is in firestore.rules
export const configured=!/YOUR_/.test(firebaseConfig.projectId);
