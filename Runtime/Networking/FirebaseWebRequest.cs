using System;
using System.Collections;
using UnityEngine;
using UnityEngine.Networking;

namespace Gamenator.FirebaseWebGL
{
    /// <summary>
    /// Minimal UnityWebRequest helper for Firebase REST calls.
    /// </summary>
    public static class FirebaseWebRequest
    {
        public static IEnumerator PostForm<T>(string url, WWWForm form, Action<FirebaseRequestResult, T> completed)
        {
            using (UnityWebRequest request = UnityWebRequest.Post(url, form))
            {
                request.SetRequestHeader("Content-Type", "application/x-www-form-urlencoded");
                yield return request.SendWebRequest();

                string response = request.downloadHandler != null ? request.downloadHandler.text : string.Empty;
                bool success = request.result == UnityWebRequest.Result.Success;
                string error = success ? string.Empty : request.error;
                var result = new FirebaseRequestResult(success, request.responseCode, error, response);

                T payload = default;
                if (success && !string.IsNullOrEmpty(response))
                {
                    try
                    {
                        payload = JsonUtility.FromJson<T>(response);
                    }
                    catch (Exception exception)
                    {
                        result = new FirebaseRequestResult(false, request.responseCode, exception.Message, response);
                    }
                }

                completed?.Invoke(result, payload);
            }
        }
    }
}
