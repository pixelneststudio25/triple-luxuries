# Admin setup (about 15 minutes)

1. **Firebase**: console.firebase.google.com > Add project > Build > Authentication > Sign-in method > enable Email/Password.
   Users tab > Add user: simisola937@gmail.com with a strong password (never share it in chat).
   Authentication > Settings > Authorized domains: add triple-luxuries.vercel.app (and your .store domain later).
2. **Firestore**: Build > Firestore Database > Create (production mode). Rules tab > paste `firestore.rules` > Publish.
3. **Web config**: Project settings > Your apps > Web app (</>) > copy apiKey, authDomain, projectId, appId into `assets/js/config.js`.
4. **Cloudinary**: Settings > Upload > Upload presets > Add: Signing mode = Unsigned, folder = triple-luxuries,
   allowed formats = jpg,png,webp, enable "Use filename = off", "Overwrite = off". Put cloud name and preset name in `assets/js/config.js`.
5. Push to GitHub. Open /admin/, sign in, then on the empty Products tab press "Load sample products" to start from the samples.

Notes: the unsigned preset name is visible in the page source, so keep the preset restricted. A signed-upload function can replace it later.
Hidden products are not secret: "hidden" only removes them from the site.
