using System;

namespace Gamenator.FirebaseWebGL.Models
{
    /// <summary>
    /// Firebase token refresh payload.
    /// </summary>
    [Serializable]
    public class FirebaseRefreshToken
    {
        public string expires_in;
        public string token_type;
        public string refresh_token;
        public string id_token;
        public string user_id;
        public string project_id;

        public override string ToString()
        {
            return $"{{ expires_in: {expires_in}, token_type: {token_type}, refresh_token: {refresh_token}, id_token: {id_token}, user_id: {user_id}, project_id: {project_id} }}";
        }
    }
}
