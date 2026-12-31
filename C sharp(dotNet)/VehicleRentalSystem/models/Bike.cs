
namespace VehicleRentalSystem.Models;

public class Bike : Vehicle
{
    public int EngineCapacity { get; set; }
    public bool HelmetAvailable { get; set; }
    public decimal Mileage { get; set; }

    public Bike(
        int id,
        string name,
        decimal price,
        string registration,
        int engineCapacity,
        bool helmet,
        decimal mileage)
        : base(id, name, price)
    {
        RegistrationNumber = registration;
        EngineCapacity = engineCapacity;
        HelmetAvailable = helmet;
        Mileage = mileage;
    }

    public override decimal CalculateRental(int days)
    {
        decimal baseAmount = base.CalculateRental(days);
        return baseAmount + 100m;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();

        Console.WriteLine("Vehicle Type     : Bike");
        Console.WriteLine($"Engine Capacity : {EngineCapacity} CC");
        Console.WriteLine($"Helmet Available: {(HelmetAvailable ? "Yes" : "No")}");
        Console.WriteLine($"Mileage         : {Mileage} KM/L");
    }

    public void StartBike()
    {
        Console.WriteLine("Bike started.");
    }
}
