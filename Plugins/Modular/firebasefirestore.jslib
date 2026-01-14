// Firebase Firestore (modular) bindings for Unity WebGL.
// Expects window.FirebaseFirestoreAPI with modular functions and a firestore instance.
mergeInto(LibraryManager.library, {

    GetDocument: function (collectionPath, documentId, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            api.getDoc(documentRef)
                .then(docSnapshot => {
                    if (docSnapshot.exists()) {
                        sendMessage(parsedObjectName, parsedCallback, JSON.stringify(docSnapshot.data()));
                    } else {
                        sendMessage(parsedObjectName, parsedCallback, "null");
                    }
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    GetDocumentsInCollection: function (collectionPath, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const collectionRef = api.collection(api.firestore, parsedPath);
            api.getDocs(collectionRef)
                .then(querySnapshot => {
                    const docs = {};
                    querySnapshot.forEach(doc => {
                        docs[doc.id] = doc.data();
                    });
                    sendMessage(parsedObjectName, parsedCallback, JSON.stringify(docs));
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    SetDocument: function (collectionPath, documentId, value, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedValue = UTF8ToString(value);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            api.setDoc(documentRef, JSON.parse(parsedValue))
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: document " + parsedId + " was set");
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    AddDocument: function (collectionPath, value, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedValue = UTF8ToString(value);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const collectionRef = api.collection(api.firestore, parsedPath);
            api.addDoc(collectionRef, JSON.parse(parsedValue))
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: document added in collection " + parsedPath);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    UpdateDocument: function (collectionPath, documentId, value, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedValue = UTF8ToString(value);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            api.updateDoc(documentRef, JSON.parse(parsedValue))
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: document " + parsedId + " was updated");
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    DeleteDocument: function (collectionPath, documentId, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            api.deleteDoc(documentRef)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: document " + parsedId + " was deleted");
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    DeleteField: function (collectionPath, documentId, field, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedField = UTF8ToString(field);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            const updatePayload = {};
            updatePayload[parsedField] = api.deleteField();

            api.updateDoc(documentRef, updatePayload)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: field " + parsedField + " was deleted");
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    AddElementInArrayField: function (collectionPath, documentId, field, value, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedField = UTF8ToString(field);
        const parsedValue = UTF8ToString(value);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            const updatePayload = {};
            updatePayload[parsedField] = api.arrayUnion(JSON.parse(parsedValue));

            api.updateDoc(documentRef, updatePayload)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: element " + parsedValue + " was added in " + parsedField);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    RemoveElementInArrayField: function (collectionPath, documentId, field, value, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedField = UTF8ToString(field);
        const parsedValue = UTF8ToString(value);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            const updatePayload = {};
            updatePayload[parsedField] = api.arrayRemove(JSON.parse(parsedValue));

            api.updateDoc(documentRef, updatePayload)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: element " + parsedValue + " was removed in " + parsedField);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    IncrementFieldValue: function (collectionPath, documentId, field, increment, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedField = UTF8ToString(field);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            const updatePayload = {};
            updatePayload[parsedField] = api.increment(increment);

            api.updateDoc(documentRef, updatePayload)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: incremented " + parsedField + " by " + increment);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    ListenForDocumentChange: function (collectionPath, documentId, includeMetadataChanges, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const documentRef = api.doc(api.firestore, parsedPath, parsedId);
            const key = getListenerKey(parsedPath + "/" + parsedId);
            const unsubscribe = api.onSnapshot(
                documentRef,
                { includeMetadataChanges: includeMetadataChanges == 1 },
                snapshot => sendMessage(parsedObjectName, parsedCallback, JSON.stringify(snapshot.data())),
                error => sendError(parsedObjectName, parsedFallback, error)
            );
            firestoreListeners()[key] = unsubscribe;
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    StopListeningForDocumentChange: function (collectionPath, documentId, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedId = UTF8ToString(documentId);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);

        try {
            const key = getListenerKey(parsedPath + "/" + parsedId);
            stopFirestoreListener(key);
            sendMessage(parsedObjectName, parsedCallback, "Success: listener was removed");
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    ListenForCollectionChange: function (collectionPath, includeMetadataChanges, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getFirestoreApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const collectionRef = api.collection(api.firestore, parsedPath);
            const key = getListenerKey(parsedPath + "/collection");
            const unsubscribe = api.onSnapshot(
                collectionRef,
                { includeMetadataChanges: includeMetadataChanges == 1 },
                querySnapshot => {
                    const docs = {};
                    querySnapshot.forEach(doc => {
                        docs[doc.id] = doc.data();
                    });
                    sendMessage(parsedObjectName, parsedCallback, JSON.stringify(docs));
                },
                error => sendError(parsedObjectName, parsedFallback, error)
            );
            firestoreListeners()[key] = unsubscribe;
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    StopListeningForCollectionChange: function (collectionPath, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(collectionPath);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);

        try {
            const key = getListenerKey(parsedPath + "/collection");
            stopFirestoreListener(key);
            sendMessage(parsedObjectName, parsedCallback, "Success: listener was removed");
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    }
});

function getFirestoreApi(objectName, fallback) {
    if (!window.FirebaseFirestoreAPI || !window.FirebaseFirestoreAPI.firestore) {
        sendMessage(objectName, fallback, "FirebaseFirestoreAPI is not initialized.");
        return null;
    }

    return window.FirebaseFirestoreAPI;
}

function firestoreListeners() {
    if (!window.FirebaseFirestoreListeners) {
        window.FirebaseFirestoreListeners = {};
    }

    return window.FirebaseFirestoreListeners;
}

function getListenerKey(path) {
    return "firestore::" + path;
}

function stopFirestoreListener(key) {
    const listeners = firestoreListeners();
    const unsubscribe = listeners[key];
    if (unsubscribe) {
        unsubscribe();
        delete listeners[key];
    }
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
