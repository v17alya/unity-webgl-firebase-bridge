# Gamenator Firebase WebGL Bridge

Unity WebGL bindings for Firebase Web SDK with two options:
- **Modular (v9+)**: recommended, tree-shakeable SDK.
- **Compat (v8 namespaced)**: legacy API for older projects.

## Features
- Auth, Firestore, Realtime Database, Storage, and basic Functions support.
- Clean C# bridge layer with Unity-friendly callbacks.
- Modular and compat JS bindings with clear separation.

## Package Structure
- `Runtime/Bridge`: C# extern bindings (WebGL).
- `Runtime/Models`: DTOs for Firebase payloads.
- `Runtime/Networking`: Minimal REST helpers (token refresh).
- `Plugins/Modular`: Modular `.jslib` files (v9+).
- `Plugins/Compat`: Compat `.jslib` files (v8 namespaced).

## Unity WebGL Loader
Make sure you expose the WebGL instance so the `.jslib` code can call Unity:

```html
<script>
  createUnityInstance(canvas, config).then((instance) => {
    window.myGameInstance = instance;
  });
</script>
```

## Modular Setup (Recommended)
Use Firebase v9+ and expose the modular APIs to globals expected by the `.jslib` files.

```html
<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
  import {
    getAuth, setPersistence, browserLocalPersistence, browserSessionPersistence, inMemoryPersistence,
    signInAnonymously, createUserWithEmailAndPassword, signInWithEmailAndPassword,
    signInWithPopup, signInWithRedirect, onAuthStateChanged, GoogleAuthProvider, FacebookAuthProvider, signOut
  } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";
  import {
    getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc,
    onSnapshot, arrayUnion, arrayRemove, increment, deleteField
  } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";
  import {
    getDatabase, ref, get, set, update, remove, push, onValue, onChildAdded, onChildChanged, onChildRemoved, runTransaction
  } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-database.js";
  import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-storage.js";

  const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT",
    databaseURL: "https://YOUR_PROJECT.firebaseio.com",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "...",
    appId: "..."
  };

  const app = initializeApp(firebaseConfig);
  window.FirebaseConfig = firebaseConfig;

  window.FirebaseAuthAPI = {
    auth: getAuth(app),
    GoogleAuthProvider,
    FacebookAuthProvider,
    setPersistence,
    signInAnonymously,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signInWithRedirect,
    onAuthStateChanged,
    signOut,
    browserLocalPersistence,
    browserSessionPersistence,
    inMemoryPersistence
  };

  function getPersistenceType(persistenceType) {
    switch (persistenceType) {
      case 0:
        return window.FirebaseAuthAPI.browserLocalPersistence;
      case 1:
        return window.FirebaseAuthAPI.browserSessionPersistence;
      case 2:
        return window.FirebaseAuthAPI.inMemoryPersistence;
      default:
        return window.FirebaseAuthAPI.browserLocalPersistence;
    }
  }

  window.FirebaseAuthAPI.getPersistenceType = getPersistenceType;

  window.FirebaseFirestoreAPI = {
    firestore: getFirestore(app),
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    onSnapshot,
    arrayUnion,
    arrayRemove,
    increment,
    deleteField
  };

  window.FirebaseDatabaseAPI = {
    db: getDatabase(app),
    ref,
    get,
    set,
    update,
    remove,
    push,
    onValue,
    onChildAdded,
    onChildChanged,
    onChildRemoved,
    runTransaction
  };

  window.FirebaseStorageAPI = {
    storage: getStorage(app),
    ref: storageRef,
    uploadBytes,
    getDownloadURL
  };
</script>
```

## Compat Setup (v8 namespaced)
1) Use either `Plugins/Modular` or `Plugins/Compat` (do not enable both). Disable the unused set in Unity Plugin Import Settings or move it out of `Plugins`.
2) Use the Firebase v8 scripts and `firebase.initializeApp`.

```html
<script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-auth.js"></script>
<script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-firestore.js"></script>
<script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-database.js"></script>
<script src="https://www.gstatic.com/firebasejs/8.10.1/firebase-storage.js"></script>
<script>
  const firebaseConfig = { /* same as above */ };
  firebase.initializeApp(firebaseConfig);
  window.FirebaseConfig = firebaseConfig;
  window.getPersistenceType = function (type) {
    if (type === 0) return firebase.auth.Auth.Persistence.LOCAL;
    if (type === 1) return firebase.auth.Auth.Persistence.SESSION;
    return firebase.auth.Auth.Persistence.NONE;
  };
</script>
```

## Unity C# Usage

```csharp
using Gamenator.FirebaseWebGL;
using Gamenator.FirebaseWebGL.Bridge;
using Gamenator.FirebaseWebGL.Models;
using UnityEngine;

public class FirebaseExample : MonoBehaviour
{
    private void Start()
    {
        FirebaseAuth.SignInAnonymously(
            gameObject.name,
            nameof(OnAuthSuccess),
            nameof(OnAuthError),
            PersistenceType.LOCAL);
    }

    private void OnAuthSuccess(string payload)
    {
        Debug.Log("Auth success: " + payload);
    }

    private void OnAuthError(string errorJson)
    {
        Debug.LogError("Auth error: " + errorJson);
    }
}
```

## Notes
- Modular and compat bindings expose the same JS function names; enable only one set at a time.
- `FirebaseAuth.RefreshToken` reads `apiKey` from `window.FirebaseConfig`.
- Firebase Web setup guide: https://firebase.google.com/docs/web/setup
