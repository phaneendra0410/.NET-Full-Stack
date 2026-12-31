
namespace VehicleRentalSystem.Models;

public class Truck : Vehicle
{
    public decimal LoadingCapacity { get; set; }
    public int NumberOfWheels { get; set; }
    public decimal MaximumLoad { get; set; }

    public Truck(
        int id,
        string name,
        decimal price,
        string registration,
        decimal loadingCapacity,
        int wheels,
        decimal maximumLoad)
        : base(id, name, price)
    {
        RegistrationNumber = registration;
        LoadingCapacity = loadingCapacity;
        NumberOfWheels = wheels;
        MaximumLoad = maximumLoad;
    }

    public override decimal CalculateRental(int days)
    {
        decimal baseAmount = base.CalculateRental(days);
        return baseAmount + 1000m;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();

        Console.WriteLine("Vehicle Type    : Truck");
        Console.WriteLine($"Loading Capacity: {LoadingCapacity} Tons");
        Console.WriteLine($"Number of Wheels: {NumberOfWheels}");
        Console.WriteLine($"Maximum Load    : {MaximumLoad} Tons");
    }

    public void LoadGoods()
    {
        Console.WriteLine("Truck loading started.");
    }
}
