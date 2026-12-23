// FILL THESE IN (see SETUP.md). Until then the public site keeps using the built-in sample products.
export const firebaseConfig={apiKey:'AIzaSyD5lyfwTMS35DejEEmvn9MS-5_kvvrW9uc',authDomain:'triple-luxuries.firebaseapp.com',projectId:'triple-luxuries',appId:'1:429955454067:web:c77bbbf8865367920b0606'};
export const cloudinary={cloudName:'yrtsmkcl',uploadPreset:'triple-luxuries'};
export const adminEmails=['simisola937@gmail.com','chinemeremo682@gmail.com']; // cosmetic only: real protection is in firestore.rules
export const configured=!/YOUR_/.test(firebaseConfig.projectId);
