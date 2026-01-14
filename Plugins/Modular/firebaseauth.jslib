// Firebase Auth (modular) bindings for Unity WebGL.
// Expects window.FirebaseAuthAPI with modular functions and an auth instance.
mergeInto(LibraryManager.library, {

    SignInAnonymously: function (objectName, callback, fallback, persistenceType) {
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getAuthApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }
        const auth = api.auth;

        try {
            api.setPersistence(auth, api.getPersistenceType(persistenceType))
                .then(() => api.signInAnonymously(auth))
                .then(result => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: anonymously signed up for " + result.user.uid);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    CreateUserWithEmailAndPassword: function (email, password, objectName, callback, fallback) {
        const parsedEmail = UTF8ToString(email);
        const parsedPassword = UTF8ToString(password);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getAuthApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }
        const auth = api.auth;

        try {
            api.createUserWithEmailAndPassword(auth, parsedEmail, parsedPassword)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: signed up for " + parsedEmail);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    SignInWithEmailAndPassword: function (email, password, objectName, callback, fallback) {
        const parsedEmail = UTF8ToString(email);
        const parsedPassword = UTF8ToString(password);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getAuthApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }
        const auth = api.auth;

        try {
            api.signInWithEmailAndPassword(auth, parsedEmail, parsedPassword)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: signed in for " + parsedEmail);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    SignInWithGoogle: function (objectName, callback, fallback, persistenceType) {
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getAuthApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }
        const auth = api.auth;

        try {
            const provider = new api.GoogleAuthProvider();
            provider.setCustomParameters({
                prompt: 'select_account'
            });

            api.setPersistence(auth, api.getPersistenceType(persistenceType))
                .then(() => api.signInWithPopup(auth, provider))
                .then(result => {
                    sendMessage(parsedObjectName, parsedCallback, JSON.stringify(result.user));
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    SignInWithFacebook: function (objectName, callback, fallback) {
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getAuthApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }
        const auth = api.auth;

        try {
            const provider = new api.FacebookAuthProvider();
            api.signInWithRedirect(auth, provider)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: signed in with Facebook!");
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    SubscribeOnAuthStateChanged: function (objectName, onUserSignedIn, onUserSignedOut) {
        const parsedObjectName = UTF8ToString(objectName);
        const parsedOnUserSignedIn = UTF8ToString(onUserSignedIn);
        const parsedOnUserSignedOut = UTF8ToString(onUserSignedOut);
        const api = getAuthApi(parsedObjectName, parsedOnUserSignedOut);
        if (!api) {
            return;
        }
        const auth = api.auth;

        try {
            api.onAuthStateChanged(auth, user => {
                if (user || auth.currentUser) {
                    sendMessage(parsedObjectName, parsedOnUserSignedIn, JSON.stringify(user));
                } else {
                    sendMessage(parsedObjectName, parsedOnUserSignedOut, "User signed out");
                }
            });
        } catch (error) {
            sendError(parsedObjectName, parsedOnUserSignedOut, error);
        }
    },

    GetCurrentUser: function () {
        const api = window.FirebaseAuthAPI;
        if (!api || !api.auth) {
            return 0;
        }

        try {
            const currentUser = api.auth.currentUser;
            if (currentUser) {
                const currentUserStr = JSON.stringify(currentUser);
                const bufferSize = lengthBytesUTF8(currentUserStr) + 1;
                const buffer = _malloc(bufferSize);
                stringToUTF8(currentUserStr, buffer, bufferSize);
                return buffer;
            }
            return 0;
        } catch (exceptionVar) {
            console.log(exceptionVar);
            return 0;
        }
    },

    SignOut: function (objectName, callback, fallback) {
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getAuthApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }
        const auth = api.auth;

        try {
            api.signOut(auth)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "User signed out");
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    }
});

function getAuthApi(objectName, fallback) {
    if (!window.FirebaseAuthAPI || !window.FirebaseAuthAPI.auth) {
        sendMessage(objectName, fallback, "FirebaseAuthAPI is not initialized.");
        return null;
    }

    return window.FirebaseAuthAPI;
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
