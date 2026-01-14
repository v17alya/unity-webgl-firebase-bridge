// Firebase Storage (modular) bindings for Unity WebGL.
// Expects window.FirebaseStorageAPI with modular functions and a storage instance.
mergeInto(LibraryManager.library, {

    UploadFile: function (path, data, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedData = UTF8ToString(data);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getStorageApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const storageRef = api.ref(api.storage, parsedPath);
            api.uploadBytes(storageRef, base64ToArrayBuffer(parsedData))
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: data was posted to " + parsedPath);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    DownloadFile: function (path, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getStorageApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const storageRef = api.ref(api.storage, parsedPath);
            api.getDownloadURL(storageRef)
                .then(url => {
                    const xhr = new XMLHttpRequest();
                    xhr.responseType = 'arraybuffer';
                    xhr.onload = function () {
                        sendMessage(parsedObjectName, parsedCallback, arrayBufferToBase64(xhr.response));
                    };
                    xhr.onerror = function () {
                        sendMessage(parsedObjectName, parsedFallback, "Download failed.");
                    };
                    xhr.open('GET', url);
                    xhr.send();
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    }
});

function getStorageApi(objectName, fallback) {
    if (!window.FirebaseStorageAPI || !window.FirebaseStorageAPI.storage) {
        sendMessage(objectName, fallback, "FirebaseStorageAPI is not initialized.");
        return null;
    }

    return window.FirebaseStorageAPI;
}

function base64ToArrayBuffer(base64) {
    const binaryString = window.atob(base64);
    const length = binaryString.length;
    const bytes = new Uint8Array(length);
    for (let i = 0; i < length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
}

function arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const length = bytes.byteLength;
    for (let i = 0; i < length; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
}

function sendMessage(objectName, methodName, payload) {
    if (window.myGameInstance && methodName) {
        window.myGameInstance.SendMessage(objectName, methodName, payload);
    }
}

function sendError(objectName, methodName, error) {
    const payload = JSON.stringify(error, Object.getOwnPropertyNames(error));
    sendMessage(objectName, methodName, payload);
}
