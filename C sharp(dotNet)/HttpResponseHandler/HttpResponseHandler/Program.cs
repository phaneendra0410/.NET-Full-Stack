using HttpResponseHandler.Services;

namespace HttpResponseHandler;

internal class Program
{
    private static readonly HttpResponseService service = new();

    private static void Main()
    {
        bool running = true;
        while (running)
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("       HTTP RESPONSE HANDLING SYSTEM");
            Console.WriteLine("========================================");
            Console.WriteLine("1. Simulate Successful Response");
            Console.WriteLine("2. Simulate Redirection Response");
            Console.WriteLine("3. Simulate Client-Side Error");
            Console.WriteLine("4. Simulate Server-Side Error");
            Console.WriteLine("5. Enter Custom HTTP Status Code");
            Console.WriteLine("6. Display Request History");
            Console.WriteLine("7. Display Response Statistics");
            Console.WriteLine("8. Exit");
            Console.Write("Enter your choice: ");
            string? input = Console.ReadLine();
            if (!int.TryParse(input, out int choice)) { Console.WriteLine("Enter a valid number."); continue; }

            switch (choice)
            {
                case 1: ProcessCategory("Successful", new[] { 200, 201, 202, 204 }); break;
                case 2: ProcessCategory("Redirection", new[] { 301, 302, 303, 304, 307, 308 }); break;
                case 3: ProcessCategory("Client-side error", new[] { 400, 401, 403, 404, 405, 408, 409, 422, 429 }); break;
                case 4: ProcessCategory("Server-side error", new[] { 500, 501, 502, 503, 504 }); break;
                case 5:
                    Console.Write("Enter HTTP status code: ");
                    if (int.TryParse(Console.ReadLine(), out int code)) service.ProcessRequest(code, "/api/custom");
                    else Console.WriteLine("Invalid status code.");
                    break;
                case 6: service.DisplayRequestHistory(); break;
                case 7: service.DisplayStatistics(); break;
                case 8: running = false; Console.WriteLine("Application closed."); break;
                default: Console.WriteLine("Choose an option from 1 to 8."); break;
            }
        }
    }

    private static void ProcessCategory(string category, int[] codes)
    {
        Console.WriteLine($"\n{category} status codes: {string.Join(", ", codes)}");
        Console.Write("Enter status code: ");
        if (!int.TryParse(Console.ReadLine(), out int code)) { Console.WriteLine("Invalid status code."); return; }
        if (!codes.Contains(code)) { Console.WriteLine("That code does not belong to the selected category."); return; }
        Console.Write("Enter request URL (default /api/profile): ");
        string url = Console.ReadLine() ?? "";
        if (string.IsNullOrWhiteSpace(url)) url = "/api/profile";
        service.ProcessRequest(code, url);
    }
}
