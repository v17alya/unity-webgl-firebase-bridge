// Firebase Functions (modular) helper bindings for Unity WebGL.
// Uses Firebase configuration to expose the projectId to Unity.
mergeInto(LibraryManager.library, {

    GetCurrentProjectId: function () {
        const config = window.FirebaseConfig || window.firebaseConfig;
        if (!config || !config.projectId) {
            console.warn("FirebaseConfig.projectId is not available.");
            return 0;
        }

        const projectId = config.projectId;
        const bufferSize = lengthBytesUTF8(projectId) + 1;
        const buffer = _malloc(bufferSize);
        stringToUTF8(projectId, buffer, bufferSize);
        return buffer;
    },

    GetApiKey: function () {
        const config = window.FirebaseConfig || window.firebaseConfig;
        if (!config || !config.apiKey) {
            console.warn("FirebaseConfig.apiKey is not available.");
            return 0;
        }

        const apiKey = config.apiKey;
        const bufferSize = lengthBytesUTF8(apiKey) + 1;
        const buffer = _malloc(bufferSize);
        stringToUTF8(apiKey, buffer, bufferSize);
        return buffer;
    }

});
