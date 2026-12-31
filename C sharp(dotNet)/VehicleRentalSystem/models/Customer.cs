
namespace VehicleRentalSystem.Models;

public class Customer
{
    public int CustomerId { get; set; }

    public string CustomerName { get; set; }

    public string CustomerEmail { get; set; }

    public string PhoneNumber { get; set; }

    public int Age { get; set; }

    public string City { get; set; }

    private string customerPin = "";

    // Write-only property
    public string CustomerPin
    {
        set
        {
            if (value.Length == 4 &&
                value.All(char.IsDigit))
            {
                customerPin = value;
            }
            else
            {
                Console.WriteLine("PIN must contain exactly four digits.");
            }
        }
    }

    public Customer()
    {
        CustomerName = "";
        CustomerEmail = "";
        PhoneNumber = "";
        City = "";
    }

    public void RegisterCustomer(
        string customerName,
        string email,
        string phoneNumber,
        int age,
        string city)
    {
        CustomerName = customerName;
        CustomerEmail = email;
        PhoneNumber = phoneNumber;
        Age = age;
        City = city;

        Console.WriteLine("Customer registered successfully.");
    }

    public bool VerifyPin(string pin)
    {
        return customerPin == pin;
    }

    public void DisplayCustomer()
    {
        Console.WriteLine($"Customer ID    : {CustomerId}");
        Console.WriteLine($"Customer Name  : {CustomerName}");
        Console.WriteLine($"Email          : {CustomerEmail}");
        Console.WriteLine($"Phone Number   : {PhoneNumber}");
        Console.WriteLine($"Age            : {Age}");
        Console.WriteLine($"City           : {City}");
    }
}
