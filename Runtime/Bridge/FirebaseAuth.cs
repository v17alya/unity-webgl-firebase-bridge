using System;
using System.Collections;
using System.Runtime.InteropServices;
using Gamenator.FirebaseWebGL;
using Gamenator.FirebaseWebGL.Models;
using UnityEngine;

namespace Gamenator.FirebaseWebGL.Bridge
{
    /// <summary>
    /// WebGL bridge for Firebase Auth JS bindings.
    /// </summary>
    public static class FirebaseAuth
    {
        [DllImport("__Internal")]
        public static extern void SignInAnonymously(string objectName, string callback, string fallback, PersistenceType persistenceType = 0);

        [DllImport("__Internal")]
        public static extern void CreateUserWithEmailAndPassword(string email, string password, string objectName, string callback,
            string fallback);

        [DllImport("__Internal")]
        public static extern void SignInWithEmailAndPassword(string email, string password, string objectName, string callback,
            string fallback);

        [DllImport("__Internal")]
        public static extern void SignInWithGoogle(string objectName, string callback,
            string fallback, PersistenceType persistenceType = 0);

        [DllImport("__Internal")]
        public static extern void SignInWithFacebook(string objectName, string callback, string fallback);

        [DllImport("__Internal")]
        public static extern void SubscribeOnAuthStateChanged(string objectName, string onUserSignedIn, string onUserSignedOut);

        [DllImport("__Internal")]
        public static extern string GetCurrentUser();

        [DllImport("__Internal")]
        public static extern void SignOut(string objectName, string callback, string fallback);

        /// <summary>
        /// Refreshes Firebase ID token via REST API.
        /// </summary>
        public static IEnumerator RefreshToken(string refreshToken, Action<FirebaseRequestResult, FirebaseRefreshToken> refreshed)
        {
            if (string.IsNullOrWhiteSpace(refreshToken))
            {
                refreshed?.Invoke(FirebaseRequestResult.Failed("Refresh token is empty."), null);
                yield break;
            }

            string apiKey = FirebaseFunctions.GetApiKey();
            if (string.IsNullOrWhiteSpace(apiKey))
            {
                refreshed?.Invoke(FirebaseRequestResult.Failed("Firebase API key is not available in JS config."), null);
                yield break;
            }

            var form = new WWWForm();
            form.AddField("grant_type", "refresh_token");
            form.AddField("refresh_token", refreshToken);

            string url = "https://securetoken.googleapis.com/v1/token?key=" + apiKey;
            yield return FirebaseWebRequest.PostForm<FirebaseRefreshToken>(url, form, refreshed);
        }
    }

    /// <summary>
    /// Firebase Auth persistence options.
    /// </summary>
    public enum PersistenceType
    {
        LOCAL = 0,
        SESSION = 1,
        NONE = 2
    }
}
