namespace HttpResponseHandler.Exceptions;

public class UnprocessableContentException : ClientErrorException
{
    public UnprocessableContentException(string url) : base(422, "Unprocessable Content", url, "The request format is valid, but one or more field values are invalid.") { }
}
