using System;

namespace Gamenator.FirebaseWebGL.Models
{
    /// <summary>
    /// Serialized Firebase user payload.
    /// </summary>
    [Serializable]
    public class FirebaseUser
    {
        public string displayName;
        public string email;
        public bool isAnonymous;
        public bool isEmailVerified;
        public FirebaseUserMetadata metadata;
        public FirebaseTokenManager stsTokenManager;
        public string phoneNumber;
        public FirebaseUserProvider[] providerData;
        public string providerId;
        public string uid;
    }
}
