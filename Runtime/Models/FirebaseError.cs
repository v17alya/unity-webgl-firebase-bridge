using System;

namespace Gamenator.FirebaseWebGL.Models
{
    /// <summary>
    /// Serialized error payload from Firebase Web SDK.
    /// </summary>
    [Serializable]
    public class FirebaseError
    {
        public string code;
        public string message;
        public string details;
    }
}
