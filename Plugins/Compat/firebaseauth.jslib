// Firebase Auth (compat namespaced) bindings for Unity WebGL.
mergeInto(LibraryManager.library, {

    SignInAnonymously: function (objectName, callback, fallback, persistenceType) {
        var parsedObjectName = UTF8ToString(objectName);
        var parsedCallback = UTF8ToString(callback);
        var parsedFallback = UTF8ToString(fallback);

        try {
			firebase.auth().setPersistence(getPersistenceType(persistenceType))
			  .then(() => {
				firebase.auth().signInAnonymously().then(function (result) {
					sendMessage(parsedObjectName, parsedCallback, "Success: anonymously signed up for " + result);
				}).catch(function (error) {
					sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
				});
			  })
			  .catch((error) => {
				sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
			  });

        } catch (error) {
            sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
        }
    },
    
    CreateUserWithEmailAndPassword: function (email, password, objectName, callback, fallback) {
        var parsedEmail = UTF8ToString(email);
        var parsedPassword = UTF8ToString(password);
        var parsedObjectName = UTF8ToString(objectName);
        var parsedCallback = UTF8ToString(callback);
        var parsedFallback = UTF8ToString(fallback);

        try {

            firebase.auth().createUserWithEmailAndPassword(parsedEmail, parsedPassword).then(function (unused) {
                sendMessage(parsedObjectName, parsedCallback, "Success: signed up for " + parsedEmail);
            }).catch(function (error) {
                sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
            });

        } catch (error) {
            sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
        }
    },

    SignInWithEmailAndPassword: function (email, password, objectName, callback, fallback) {
        var parsedEmail = UTF8ToString(email);
        var parsedPassword = UTF8ToString(password);
        var parsedObjectName = UTF8ToString(objectName);
        var parsedCallback = UTF8ToString(callback);
        var parsedFallback = UTF8ToString(fallback);

        try {

            firebase.auth().signInWithEmailAndPassword(parsedEmail, parsedPassword).then(function (unused) {
                sendMessage(parsedObjectName, parsedCallback, "Success: signed in for " + parsedEmail);
            }).catch(function (error) {
                sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
            });

        } catch (error) {
            sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
        }
    },

    SignInWithGoogle: function (objectName, callback, fallback, persistenceType) {
        var parsedObjectName = UTF8ToString(objectName);
        var parsedCallback = UTF8ToString(callback);
        var parsedFallback = UTF8ToString(fallback);

        try {
            var provider = new firebase.auth.GoogleAuthProvider();

			firebase.auth().setPersistence(getPersistenceType(persistenceType))
			  .then(() => {
				firebase.auth().signInWithPopup(provider).then(function (user) {
					sendMessage(parsedObjectName, parsedCallback, JSON.stringify(user));
				}).catch(function (error) {
					sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
				});
			  })
			  .catch((error) => {
				sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
			  });

        } catch (error) {
            sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
        }
    },

    SignInWithFacebook: function (objectName, callback, fallback) {
        var parsedObjectName = UTF8ToString(objectName);
        var parsedCallback = UTF8ToString(callback);
        var parsedFallback = UTF8ToString(fallback);

        try {
            var provider = new firebase.auth.FacebookAuthProvider();
            firebase.auth().signInWithRedirect(provider).then(function (unused) {
                sendMessage(parsedObjectName, parsedCallback, "Success: signed in with Facebook!");
            }).catch(function (error) {
                sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
            });

        } catch (error) {
            sendMessage(parsedObjectName, parsedFallback, JSON.stringify(error, Object.getOwnPropertyNames(error)));
        }
    },

    SubscribeOnAuthStateChanged: function (objectName, onUserSignedIn, onUserSignedOut) {
        var parsedObjectName = UTF8ToString(objectName);
        var parsedOnUserSignedIn = UTF8ToString(onUserSignedIn);
        var parsedOnUserSignedOut = UTF8ToString(onUserSignedOut);

        firebase.auth().onAuthStateChanged(function(user) {
            if (user) {
                sendMessage(parsedObjectName, parsedOnUserSignedIn, JSON.stringify(user));
            } else {
                sendMessage(parsedObjectName, parsedOnUserSignedOut, "User signed out");
            }
        });

    },
	
	GetCurrentUser: function () {
		try {
			const currentUser = firebase.auth().currentUser;
			if (currentUser) {
				var currentUserStr = JSON.stringify(currentUser);
				var bufferSize = lengthBytesUTF8(currentUserStr) + 1;
				var buffer = _malloc(bufferSize);
				stringToUTF8(currentUserStr, buffer, bufferSize);
				return buffer;
			}
			else {
				return null;
			}
		}
		catch (exceptionVar) {
			console.log(exceptionVar);
			return null;
		}
    },

    SignOut: function (objectName, onUserSignedIn, onUserSignedOut) {
        var parsedObjectName = UTF8ToString(objectName);
        var parsedOnUserSignedIn = UTF8ToString(onUserSignedIn);
        var parsedOnUserSignedOut = UTF8ToString(onUserSignedOut);

        firebase.auth().signOut(function(user) {
            if (user) {
                sendMessage(parsedObjectName, parsedOnUserSignedIn, JSON.stringify(user));
            } else {
                sendMessage(parsedObjectName, parsedOnUserSignedOut, "User signed out");
            }
        });

    },
	
	  /*OnAuthStateChanged: function (objectName, onUserSignedIn, onUserSignedOut) {
        var parsedObjectName = UTF8ToString(objectName);
        var parsedOnUserSignedIn = UTF8ToString(onUserSignedIn);
        var parsedOnUserSignedOut = UTF8ToString(onUserSignedOut);
		var actionCodeSettings = null;

        firebase.auth().onAuthStateChanged(function(user) {
            if (user) {
                sendMessage(parsedObjectName, parsedOnUserSignedIn, JSON.stringify(user));
				
				firebase.auth().currentUser.sendEmailVerification(actionCodeSettings)
					.then(function() {
					  // Verification email sent.
					  sendMessage(parsedObjectName, parsedOnUserSignedIn, JSON.stringify(user));
					})
					.catch(function(error) {
					  // Error occurred. Inspect error.code.
					  sendMessage(parsedObjectName, parsedOnUserSignedOut, "User signed out");
					});
            } else {
                sendMessage(parsedObjectName, parsedOnUserSignedOut, "User signed out");
            }
        });

    },*/
});

// Dispatches callbacks back into Unity.
function sendMessage(objectName, methodName, payload) {
    if (window.myGameInstance && methodName) {
        window.myGameInstance.SendMessage(objectName, methodName, payload);
    }
}
