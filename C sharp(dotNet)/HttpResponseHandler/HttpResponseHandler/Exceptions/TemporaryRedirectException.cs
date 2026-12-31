namespace HttpResponseHandler.Exceptions;

public class TemporaryRedirectException : RedirectionException
{
    public TemporaryRedirectException(string url, string redirectUrl)
        : base(307, "Temporary Redirect", url, redirectUrl, "Resource is temporarily redirected; the HTTP method is preserved.") { }
}
