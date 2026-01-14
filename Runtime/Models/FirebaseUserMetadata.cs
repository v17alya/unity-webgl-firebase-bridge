using System;

namespace Gamenator.FirebaseWebGL.Models
{
    /// <summary>
    /// Firebase user metadata timestamps.
    /// </summary>
    [Serializable]
    public class FirebaseUserMetadata
    {
        public ulong lastSignInTimestamp;
        public ulong creationTimestamp;
    }
}
