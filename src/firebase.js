// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'
import { getFirestore} from 'firebase/firestore'
import {getStorage } from 'firebase/storage'

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZd_KJ21KcRuy_zGISdf93kElVpFefafI",
  authDomain: "myblog-a31d7.firebaseapp.com",
  projectId: "myblog-a31d7",
  storageBucket: "myblog-a31d7.firebasestorage.app",
  messagingSenderId: "158759914801",
  appId: "1:158759914801:web:e54cf647e9487148b7b410",
  measurementId: "G-LZ2B1V5PJY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app);
 export const db = getFirestore(app)
 export const storage = getStorage(app)

//  import React from 'react'
// import { Cloudinary } from '@cloudinary/url-gen';
// import { auto } from '@cloudinary/url-gen/actions/resize';
// import { autoGravity } from '@cloudinary/url-gen/qualifiers/gravity';
// import { AdvancedImage } from '@cloudinary/react';

// const App = () => {
//   const cld = new Cloudinary({ cloud: { cloudName: 'dlx4myhg7' } });
  
  // Use this sample image or upload your own via the Media Explorer
//   const img = cld
//         .image('cld-sample-5')
//         .format('auto') // Optimize delivery by resizing and applying auto-format and auto-quality
//         .quality('auto')
//         .resize(auto().gravity(autoGravity()).width(500).height(500)); // Transform the image: auto-crop to square aspect_ratio

//   return (<AdvancedImage cldImg={img}/>);
// };

// export default App



// cloud name dlx4myhg7
// api key 375546245559436
// API SECRET ofW4nm7etomuHV3D5LV2kqHgl34
// API ENVIRONMENT VARIABLE CLOUDINARY_URL=cloudinary://375546245559436:ofW4nm7etomuHV3D5LV2kqHgl34@dlx4myhg7