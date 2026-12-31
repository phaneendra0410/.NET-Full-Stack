namespace HttpResponseHandler.Exceptions;

public class SeeOtherException : RedirectionException
{
    public SeeOtherException(string url, string redirectUrl)
        : base(303, "See Other", url, redirectUrl, "Retrieve the resource using the redirected location.") { }
}
