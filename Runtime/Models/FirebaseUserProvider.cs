using System;

namespace Gamenator.FirebaseWebGL.Models
{
    /// <summary>
    /// Provider details for a Firebase user.
    /// </summary>
    [Serializable]
    public class FirebaseUserProvider
    {
        public string displayName;
        public string email;
        public string photoUrl;
        public string providerId;
        public string userId;
    }
}
