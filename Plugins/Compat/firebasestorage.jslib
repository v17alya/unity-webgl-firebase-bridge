// Firebase Storage (compat namespaced) bindings for Unity WebGL.
mergeInto(LibraryManager.library, {

    UploadFile: function(path, data, objectName, callback, fallback) {

        let parsedPath = UTF8ToString(path);
        let parsedData = UTF8ToString(data);
        let parsedObjectName = UTF8ToString(objectName);
        let parsedCallback = UTF8ToString(callback);
        let parsedFallback = UTF8ToString(fallback);

        try {

            firebase.storage().ref(parsedPath).put(base64ToArrayBuffer(parsedData)).then(function(snapshot) {
                window.myGameInstance.SendMessage(parsedObjectName, parsedCallback, "Success: data was posted to " + parsedPath);
            });

        } catch (error) {
            window.myGameInstance.SendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
        }

        function base64ToArrayBuffer(base64) {
            let binary_string = window.atob(base64);
            let len = binary_string.length;
            let bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) {
                bytes[i] = binary_string.charCodeAt(i);
            }
            return bytes.buffer;
        }
    },

    DownloadFile: function(path, objectName, callback, fallback) {

        let parsedPath = UTF8ToString(path);
        let parsedObjectName = UTF8ToString(objectName);
        let parsedCallback = UTF8ToString(callback);
        let parsedFallback = UTF8ToString(fallback);

        try {

            firebase.storage().ref(parsedPath).getDownloadURL().then(function(url) {
                
                let xhr = new XMLHttpRequest();
                xhr.responseType = 'arraybuffer';
                xhr.onload = function(event) {
                  let data = xhr.response;
                  window.myGameInstance.SendMessage(parsedObjectName, parsedCallback, arrayBufferToBase64(data));
                };
                xhr.open('GET', url);
                xhr.send();
              
              }).catch(function(error) {
                window.myGameInstance.SendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
              });

        } catch (error) {
            window.myGameInstance.SendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
        }

        function arrayBufferToBase64( buffer ) {
            let binary = '';
            let bytes = new Uint8Array( buffer );
            let len = bytes.byteLength;
            for (let i = 0; i < len; i++) {
                binary += String.fromCharCode( bytes[ i ] );
            }
            return window.btoa( binary );
        }
    }
});
