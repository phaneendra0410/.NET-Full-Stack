
namespace VehicleRentalSystem.Models;

public class Vehicle
{
    private int vehicleId;
    private decimal rentalPricePerDay;

    // Instance fields
    protected string vehicleName;
    protected string registrationNumber;
    protected bool isAvailable;

    // Static fields
    public static string companyName;
    public static int totalVehicles;
    public static int totalBookings;
    public static decimal totalRevenue;

    // Constants
    public const decimal GST_RATE = 18m;
    public const int MAX_RENTAL_DAYS = 30;

    // Readonly field
    public readonly DateTime registrationDate;

    private static int nextVehicleId = 100;

    // Properties
    public int VehicleId => vehicleId;

    public string VehicleName { get; set; }

    public string VehicleColor { get; set; }

    public string RegistrationNumber
    {
        get;
        init;
    }

    public int RentalDays { get; set; }

    public decimal RentalPricePerDay
    {
        get => rentalPricePerDay;
        set
        {
            if (value > 0)
            {
                rentalPricePerDay = value;
            }
            else
            {
                Console.WriteLine("Rental price must be greater than zero.");
            }
        }
    }

    public decimal TotalRentalAmount =>
        RentalPricePerDay * RentalDays;

    public decimal GSTAmount =>
        TotalRentalAmount * GST_RATE / 100;

    public bool IsAvailable
    {
        get => isAvailable;
        set => isAvailable = value;
    }

    // Static constructor
    static Vehicle()
    {
        companyName = "ABC Vehicle Rentals";
        totalVehicles = 0;
        totalBookings = 0;
        totalRevenue = 0;

        Console.WriteLine("Vehicle class initialized.");
    }

    // Parameterless constructor
    public Vehicle() : this(0, "Unknown Vehicle", 500m)
    {
        Console.WriteLine("Parameterless constructor executed.");
    }

    // Constructor with two parameters
    public Vehicle(int vehicleId, string vehicleName)
        : this(vehicleId, vehicleName, 500m)
    {
        Console.WriteLine("Two-parameter constructor executed.");
    }

    // Parameterized constructor
    public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
    {
        this.vehicleId = vehicleId > 0 ? vehicleId : ++nextVehicleId;

        if (this.vehicleId > nextVehicleId)
            nextVehicleId = this.vehicleId;

        this.vehicleName = vehicleName;
        VehicleName = vehicleName;
        RentalPricePerDay = rentalPricePerDay > 0 ? rentalPricePerDay : 500m;

        isAvailable = true;
        registrationDate = DateTime.Now;

        totalVehicles++;

        Console.WriteLine("Vehicle parameterized constructor executed.");
    }

    // Copy constructor
    public Vehicle(Vehicle existingVehicle)
        : this(++nextVehicleId,
               existingVehicle.VehicleName,
               existingVehicle.RentalPricePerDay)
    {
        VehicleColor = existingVehicle.VehicleColor;
        RegistrationNumber = existingVehicle.RegistrationNumber;
        Console.WriteLine("Copy constructor executed.");
    }

    // Static method
    public static void DisplayCompanyDetails()
    {
        Console.WriteLine($"Company Name: {companyName}");
        Console.WriteLine($"GST Rate: {GST_RATE}%");
    }

    public static void DisplayStatistics()
    {
        Console.WriteLine("\n========== COMPANY STATISTICS ==========");
        Console.WriteLine($"Company Name : {companyName}");
        Console.WriteLine($"Total Vehicles: {totalVehicles}");
        Console.WriteLine($"Total Bookings: {totalBookings}");
        Console.WriteLine($"Total Revenue : Rs. {totalRevenue:N2}");
    }

    public static decimal CalculateGST(decimal amount)
    {
        return amount * GST_RATE / 100;
    }

    public static bool ValidateRentalDays(int days)
    {
        return days >= 1 && days <= MAX_RENTAL_DAYS;
    }

    // Non-static methods
    public virtual decimal CalculateRental(int days)
    {
        return RentalPricePerDay * days;
    }

    public virtual void DisplayVehicleDetails()
    {
        Console.WriteLine("\n========== VEHICLE DETAILS ==========");
        Console.WriteLine($"Vehicle ID          : {VehicleId}");
        Console.WriteLine($"Vehicle Name        : {VehicleName}");
        Console.WriteLine($"Registration Number : {RegistrationNumber}");
        Console.WriteLine($"Rental Price/Day    : Rs. {RentalPricePerDay:N2}");
        Console.WriteLine($"Availability        : {(IsAvailable ? "Available" : "Rented")}");
        Console.WriteLine($"Registration Date   : {registrationDate}");
    }

    public void RentVehicle()
    {
        if (IsAvailable)
        {
            IsAvailable = false;
            Console.WriteLine("Vehicle rented successfully.");
        }
        else
        {
            Console.WriteLine("Vehicle is already rented.");
        }
    }

    public void ReturnVehicle()
    {
        IsAvailable = true;
        Console.WriteLine("Vehicle returned successfully.");
    }

    public decimal CalculateRentalAmount(int days)
    {
        return CalculateRental(days);
    }

    public void UpdateRentalPrice(decimal price)
    {
        RentalPricePerDay = price;
    }

    // out parameter
    public static void CalculateRentalBill(
        decimal price,
        int days,
        out decimal baseAmount,
        out decimal gstAmount,
        out decimal finalAmount)
    {
        baseAmount = price * days;
        gstAmount = CalculateGST(baseAmount);
        finalAmount = baseAmount + gstAmount;
    }

    // in parameter
    public static void DisplayRentalPrice(in decimal price)
    {
        Console.WriteLine($"Rental Price: Rs. {price:N2}");

        // price = 1000; // Not allowed because it is an in parameter.
    }
}
