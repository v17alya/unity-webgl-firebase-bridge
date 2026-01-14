namespace Gamenator.FirebaseWebGL
{
    /// <summary>
    /// Lightweight result for Firebase REST calls.
    /// </summary>
    public readonly struct FirebaseRequestResult
    {
        public bool Success { get; }
        public long StatusCode { get; }
        public string Error { get; }
        public string RawResponse { get; }

        public FirebaseRequestResult(bool success, long statusCode, string error, string rawResponse)
        {
            Success = success;
            StatusCode = statusCode;
            Error = error;
            RawResponse = rawResponse;
        }

        public static FirebaseRequestResult Failed(string error)
        {
            return new FirebaseRequestResult(false, 0, error, string.Empty);
        }
    }
}
