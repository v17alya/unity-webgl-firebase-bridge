using System.Runtime.InteropServices;

namespace Gamenator.FirebaseWebGL.Bridge
{
    /// <summary>
    /// WebGL bridge for Firebase Functions JS bindings.
    /// </summary>
    public static class FirebaseFunctions
    {
        /// <summary>
        /// Returns the Firebase project ID from the JS bootstrap code.
        /// </summary>
        public static string GetProjectId()
        {
#if UNITY_WEBGL && !UNITY_EDITOR
            return GetCurrentProjectId();
#else
            return string.Empty;
#endif
        }

        /// <summary>
        /// Returns the Firebase API key from the JS bootstrap code.
        /// </summary>
        public static string GetApiKey()
        {
#if UNITY_WEBGL && !UNITY_EDITOR
            return GetApiKeyInternal();
#else
            return string.Empty;
#endif
        }

        [DllImport("__Internal")]
        private static extern string GetCurrentProjectId();

        [DllImport("__Internal", EntryPoint = "GetApiKey")]
        private static extern string GetApiKeyInternal();
    }
}
