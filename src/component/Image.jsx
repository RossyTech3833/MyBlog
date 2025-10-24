import React from "react";
import { useState,useEffect } from "react";

function useBase64ToBlob(base64, mimeType = 'image/jpeg') {
    const [blobUrl, setBlobUrl] = useState("");
  
    useEffect(() => {
      if (!base64) return;
  
      const byteString = atob(base64.split(',')[1]);
      const byteArray = new Uint8Array(byteString.length);
  
      for (let i = 0; i < byteString.length; i++) {
        byteArray[i] = byteString.charCodeAt(i);
      }
  
      const blob = new Blob([byteArray], { type: mimeType });
      const url = URL.createObjectURL(blob);
      setBlobUrl(url);
  
      return () => URL.revokeObjectURL(url);
    }, [base64, mimeType]);
  
    return blobUrl;
  }
  export default useBase64ToBlob