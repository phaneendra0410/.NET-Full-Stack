using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Models;
using NotImplementedException = HttpResponseHandler.Exceptions.NotImplementedException;

namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    private int totalRequests, successfulResponses, redirectionResponses, clientErrors, serverErrors;
    private readonly List<ApiResponse> history = new();
    private readonly Dictionary<string, string> cache = new() { ["/api/profile"] = "Cached profile data: user=Alex" };

    public ApiResponse? ProcessRequest(int statusCode, string requestUrl)
    {
        totalRequests++;
        ApiResponse? response = null;
        try
        {
            response = HandleResponse(statusCode, requestUrl);
            DisplayResponse(response);
            history.Add(response);
        }
        catch (UnauthorizedException ex) when (ex.StatusCode == 401)
        {
            DisplayException(ex, "AUTHENTICATION ERROR");
        }
        catch (TooManyRequestsException ex) when (ex.StatusCode == 429)
        {
            DisplayException(ex, "RATE LIMIT ERROR");
        }
        catch (ServiceUnavailableException ex) when (ex.StatusCode == 503)
        {
            DisplayException(ex, "TEMPORARY SERVER FAILURE");
        }
        catch (GatewayTimeoutException ex) when (ex.StatusCode == 504)
        {
            DisplayException(ex, "GATEWAY TIMEOUT");
        }
        catch (BadRequestException ex) { DisplayException(ex); }
        catch (ForbiddenException ex) { DisplayException(ex); }
        catch (NotFoundException ex) { DisplayException(ex); }
        catch (MethodNotAllowedException ex) { DisplayException(ex); }
        catch (RequestTimeoutException ex) { DisplayException(ex); }
        catch (ConflictException ex) { DisplayException(ex); }
        catch (UnprocessableContentException ex) { DisplayException(ex); }
        catch (InternalServerErrorException ex) { DisplayException(ex); }
        catch (NotImplementedException ex) { DisplayException(ex); }
        catch (BadGatewayException ex) { DisplayException(ex); }
        catch (RedirectionException ex) { DisplayRedirect(ex); }
        catch (ClientErrorException ex) { DisplayException(ex); }
        catch (ServerErrorException ex) { DisplayException(ex); }
        catch (HttpResponseException ex) { DisplayException(ex); }
        catch (ArgumentOutOfRangeException ex) { Console.WriteLine($"Unsupported status code: {ex.ActualValue}. {ex.Message}"); }
        catch (Exception) { Console.WriteLine("Unexpected error. The request could not be processed."); throw; }
        finally
        {
            Console.WriteLine("\nRequest execution completed.");
            Console.WriteLine($"Execution timestamp: {DateTime.Now:yyyy-MM-dd HH:mm:ss}");
            Console.WriteLine($"Total processed requests: {totalRequests}");
        }
        return response;
    }

    public ApiResponse HandleResponse(int statusCode, string requestUrl = "/api/profile")
    {
        switch (statusCode)
        {
            case 200: successfulResponses++; return Success(200, "OK", "Request processed successfully.", new { Result = "Profile data" });
            case 201: successfulResponses++; return Success(201, "Created", "Resource created successfully.", new { Id = 101 });
            case 202: successfulResponses++; return Success(202, "Accepted", "Request accepted for processing.", new { State = "Queued" });
            case 204: successfulResponses++; return Success(204, "No Content", "Request completed successfully; no response body is returned.", null);
            case 301: redirectionResponses++; throw new MovedPermanentlyException(requestUrl, "/api/v2/profile");
            case 302: redirectionResponses++; throw new FoundRedirectException(requestUrl, "/api/temp/profile");
            case 303: redirectionResponses++; throw new SeeOtherException(requestUrl, "/api/result");
            case 304:
                redirectionResponses++;
                string cached = cache.TryGetValue(requestUrl, out var data) ? data : "Cached representation is not available.";
                return Success(304, "Not Modified", "Resource has not changed. Reusing the cached response.", cached);
            case 307: redirectionResponses++; throw new TemporaryRedirectException(requestUrl, "/api/temp/profile");
            case 308: redirectionResponses++; throw new PermanentRedirectException(requestUrl, "/api/v2/profile");
            case 400: clientErrors++; throw new BadRequestException(requestUrl);
            case 401: clientErrors++; throw new UnauthorizedException(requestUrl);
            case 403: clientErrors++; throw new ForbiddenException(requestUrl);
            case 404: clientErrors++; throw new NotFoundException(requestUrl);
            case 405: clientErrors++; throw new MethodNotAllowedException(requestUrl);
            case 408: clientErrors++; throw new RequestTimeoutException(requestUrl);
            case 409: clientErrors++; throw new ConflictException(requestUrl);
            case 422: clientErrors++; throw new UnprocessableContentException(requestUrl);
            case 429: clientErrors++; throw new TooManyRequestsException(requestUrl);
            case 500: serverErrors++; throw new InternalServerErrorException(requestUrl);
            case 501: serverErrors++; throw new NotImplementedException(requestUrl);
            case 502: serverErrors++; throw new BadGatewayException(requestUrl);
            case 503: serverErrors++; throw new ServiceUnavailableException(requestUrl);
            case 504: serverErrors++; throw new GatewayTimeoutException(requestUrl);
            default: throw new ArgumentOutOfRangeException(nameof(statusCode), statusCode, "Unsupported HTTP status code.");
        }
    }

    private static ApiResponse Success(int code, string name, string message, object? data)
        => new(code, name, message, data, DateTime.Now);

    public bool ValidateRequest(string requestUrl) => !string.IsNullOrWhiteSpace(requestUrl) && requestUrl.StartsWith('/');
    public bool AuthenticateUser(string? token) => !string.IsNullOrWhiteSpace(token) && token == "demo-token";
    public bool AuthorizeUser(string role) => role.Equals("admin", StringComparison.OrdinalIgnoreCase);
    public string? FindResource(int id) => id == 1 ? "Sample resource" : null;
    public void RedirectRequest(string originalUrl, string redirectUrl, string method, int statusCode)
    {
        Console.WriteLine($"Original URL : {originalUrl}");
        Console.WriteLine($"Redirect URL : {redirectUrl}");
        Console.WriteLine($"HTTP Method  : {method}");
        if (statusCode is 307 or 308) Console.WriteLine("HTTP method is preserved during this redirect.");
    }
    public void DisplayResponse(ApiResponse response)
    {
        Console.WriteLine("\n================ HTTP RESPONSE ================");
        Console.WriteLine($"Status Code : {response.StatusCode}");
        Console.WriteLine($"Status Name : {response.StatusName}");
        Console.WriteLine($"Message     : {response.Message}");
        Console.WriteLine($"Data        : {response.Data ?? "<no content>"}");
        Console.WriteLine($"Timestamp   : {response.Timestamp:yyyy-MM-dd HH:mm:ss}");
    }
    private void DisplayException(HttpResponseException ex, string heading = "HTTP ERROR")
    {
        history.Add(new ApiResponse(ex.StatusCode, ex.StatusName, ex.Message, ex.GetType().Name, ex.Timestamp));
        Console.WriteLine($"\n================ {heading} ================");
        Console.WriteLine($"Request URL : {ex.RequestUrl}");
        Console.WriteLine($"Status Code : {ex.StatusCode}");
        Console.WriteLine($"Status Name : {ex.StatusName}");
        Console.WriteLine($"Exception   : {ex.GetType().Name}");
        Console.WriteLine($"Message     : {ex.Message}");
    }
    private void DisplayRedirect(RedirectionException ex)
    {
        DisplayException(ex, "REDIRECTION RESPONSE");
        Console.WriteLine($"Redirect URL: {ex.RedirectUrl}");
        if (ex.StatusCode is 307 or 308) Console.WriteLine("HTTP method is preserved for this redirect.");
    }
    public void DisplayRequestHistory()
    {
        Console.WriteLine("\n========== REQUEST HISTORY ==========");
        if (history.Count == 0) { Console.WriteLine("No successful response records yet. Exceptions are shown when processed."); return; }
        foreach (var item in history) Console.WriteLine(item.ToString());
    }
    public (int TotalRequests, int SuccessfulResponses, int RedirectionResponses, int ClientErrors, int ServerErrors) GetResponseStatistics()
        => (totalRequests, successfulResponses, redirectionResponses, clientErrors, serverErrors);
    public void DisplayStatistics()
    {
        var s = GetResponseStatistics();
        Console.WriteLine("\n========== RESPONSE STATISTICS ==========");
        Console.WriteLine($"Total Requests        : {s.TotalRequests}");
        Console.WriteLine($"Successful Responses  : {s.SuccessfulResponses}");
        Console.WriteLine($"Redirection Responses : {s.RedirectionResponses}");
        Console.WriteLine($"Client-Side Errors    : {s.ClientErrors}");
        Console.WriteLine($"Server-Side Errors    : {s.ServerErrors}");
    }
}
