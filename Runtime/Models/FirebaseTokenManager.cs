using System;

namespace Gamenator.FirebaseWebGL.Models
{
    /// <summary>
    /// Token container used by Firebase user payloads.
    /// </summary>
    [Serializable]
    public class FirebaseTokenManager
    {
        public string refreshToken;
        public string accessToken;
        public long expirationTime;
    }
}
