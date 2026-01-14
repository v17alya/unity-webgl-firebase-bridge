// Firebase Realtime Database (modular) bindings for Unity WebGL.
// Expects window.FirebaseDatabaseAPI with modular functions and a db instance.
mergeInto(LibraryManager.library, {

    GetJSON: function (path, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getDatabaseApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const reference = api.ref(api.db, parsedPath);
            api.get(reference)
                .then(snapshot => {
                    sendMessage(parsedObjectName, parsedCallback, JSON.stringify(snapshot.val()));
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    PostJSON: function (path, value, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedValue = UTF8ToString(value);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getDatabaseApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const reference = api.ref(api.db, parsedPath);
            api.set(reference, JSON.parse(parsedValue))
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: " + parsedValue + " was posted to " + parsedPath);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    PushJSON: function (path, value, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedValue = UTF8ToString(value);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getDatabaseApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const reference = api.ref(api.db, parsedPath);
            api.set(api.push(reference), JSON.parse(parsedValue))
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: " + parsedValue + " was pushed to " + parsedPath);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    UpdateJSON: function (path, value, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedValue = UTF8ToString(value);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getDatabaseApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const reference = api.ref(api.db, parsedPath);
            api.update(reference, JSON.parse(parsedValue))
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: " + parsedValue + " was updated in " + parsedPath);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    DeleteJSON: function (path, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getDatabaseApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const reference = api.ref(api.db, parsedPath);
            api.remove(reference)
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: " + parsedPath + " was deleted");
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    ListenForValueChanged: function (path, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getDatabaseApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const reference = api.ref(api.db, parsedPath);
            const key = getListenerKey(parsedPath, "value");
            const unsubscribe = api.onValue(
                reference,
                snapshot => sendMessage(parsedObjectName, parsedCallback, JSON.stringify(snapshot.val())),
                error => sendError(parsedObjectName, parsedFallback, error)
            );
            databaseListeners()[key] = unsubscribe;
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    StopListeningForValueChanged: function (path, objectName, callback, fallback) {
        stopDatabaseListener(path, "value", objectName, callback, fallback);
    },

    ListenForChildAdded: function (path, objectName, callback, fallback) {
        listenForChildEvent(path, "child_added", objectName, callback, fallback);
    },

    StopListeningForChildAdded: function (path, objectName, callback, fallback) {
        stopDatabaseListener(path, "child_added", objectName, callback, fallback);
    },

    ListenForChildChanged: function (path, objectName, callback, fallback) {
        listenForChildEvent(path, "child_changed", objectName, callback, fallback);
    },

    StopListeningForChildChanged: function (path, objectName, callback, fallback) {
        stopDatabaseListener(path, "child_changed", objectName, callback, fallback);
    },

    ListenForChildRemoved: function (path, objectName, callback, fallback) {
        listenForChildEvent(path, "child_removed", objectName, callback, fallback);
    },

    StopListeningForChildRemoved: function (path, objectName, callback, fallback) {
        stopDatabaseListener(path, "child_removed", objectName, callback, fallback);
    },

    ModifyNumberWithTransaction: function (path, amount, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getDatabaseApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const reference = api.ref(api.db, parsedPath);
            api.runTransaction(reference, currentValue => {
                return isNaN(currentValue) ? amount : currentValue + amount;
            })
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: transaction run in " + parsedPath);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    },

    ToggleBooleanWithTransaction: function (path, objectName, callback, fallback) {
        const parsedPath = UTF8ToString(path);
        const parsedObjectName = UTF8ToString(objectName);
        const parsedCallback = UTF8ToString(callback);
        const parsedFallback = UTF8ToString(fallback);
        const api = getDatabaseApi(parsedObjectName, parsedFallback);
        if (!api) {
            return;
        }

        try {
            const reference = api.ref(api.db, parsedPath);
            api.runTransaction(reference, currentValue => {
                return typeof currentValue === "boolean" ? !currentValue : true;
            })
                .then(() => {
                    sendMessage(parsedObjectName, parsedCallback, "Success: transaction run in " + parsedPath);
                })
                .catch(error => sendError(parsedObjectName, parsedFallback, error));
        } catch (error) {
            sendError(parsedObjectName, parsedFallback, error);
        }
    }
});

function getDatabaseApi(objectName, fallback) {
    if (!window.FirebaseDatabaseAPI || !window.FirebaseDatabaseAPI.db) {
        sendMessage(objectName, fallback, "FirebaseDatabaseAPI is not initialized.");
        return null;
    }

    return window.FirebaseDatabaseAPI;
}

function databaseListeners() {
    if (!window.FirebaseDatabaseListeners) {
        window.FirebaseDatabaseListeners = {};
    }

    return window.FirebaseDatabaseListeners;
}

function listenForChildEvent(path, eventName, objectName, callback, fallback) {
    const parsedPath = UTF8ToString(path);
    const parsedObjectName = UTF8ToString(objectName);
    const parsedCallback = UTF8ToString(callback);
    const parsedFallback = UTF8ToString(fallback);
    const api = getDatabaseApi(parsedObjectName, parsedFallback);
    if (!api) {
        return;
    }

    try {
        const reference = api.ref(api.db, parsedPath);
        const key = getListenerKey(parsedPath, eventName);
        let unsubscribe = null;

        if (eventName === "child_added") {
            unsubscribe = api.onChildAdded(reference, snapshot => sendMessage(parsedObjectName, parsedCallback, JSON.stringify(snapshot.val())),
                error => sendError(parsedObjectName, parsedFallback, error));
        } else if (eventName === "child_changed") {
            unsubscribe = api.onChildChanged(reference, snapshot => sendMessage(parsedObjectName, parsedCallback, JSON.stringify(snapshot.val())),
                error => sendError(parsedObjectName, parsedFallback, error));
        } else if (eventName === "child_removed") {
            unsubscribe = api.onChildRemoved(reference, snapshot => sendMessage(parsedObjectName, parsedCallback, JSON.stringify(snapshot.val())),
                error => sendError(parsedObjectName, parsedFallback, error));
        }

        if (unsubscribe) {
            databaseListeners()[key] = unsubscribe;
        }
    } catch (error) {
        sendError(parsedObjectName, parsedFallback, error);
    }
}

function stopDatabaseListener(path, eventName, objectName, callback, fallback) {
    const parsedPath = UTF8ToString(path);
    const parsedObjectName = UTF8ToString(objectName);
    const parsedCallback = UTF8ToString(callback);
    const parsedFallback = UTF8ToString(fallback);
    const api = getDatabaseApi(parsedObjectName, parsedFallback);
    if (!api) {
        return;
    }

    try {
        const key = getListenerKey(parsedPath, eventName);
        const listeners = databaseListeners();
        const unsubscribe = listeners[key];
        if (unsubscribe) {
            unsubscribe();
            delete listeners[key];
        }

        sendMessage(parsedObjectName, parsedCallback, "Success: listener removed");
    } catch (error) {
        sendError(parsedObjectName, parsedFallback, error);
    }
}

function getListenerKey(path, eventName) {
    return path + "::" + eventName;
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
