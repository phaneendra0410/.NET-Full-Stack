
namespace VehicleRentalSystem.Models;

public class Car : Vehicle
{
    public int NumberOfSeats { get; set; }
    public string FuelType { get; set; }
    public bool IsACAvailable { get; set; }

    public Car(
        int id,
        string name,
        decimal price,
        string registration,
        int seats,
        string fuel,
        bool ac)
        : base(id, name, price)
    {
        RegistrationNumber = registration;
        NumberOfSeats = seats;
        FuelType = fuel;
        IsACAvailable = ac;
    }

    public override decimal CalculateRental(int days)
    {
        decimal baseAmount = base.CalculateRental(days);
        return baseAmount + 500m;
    }

    public override void DisplayVehicleDetails()
    {
        base.DisplayVehicleDetails();

        Console.WriteLine($"Vehicle Type : Car");
        Console.WriteLine($"Seats        : {NumberOfSeats}");
        Console.WriteLine($"Fuel Type    : {FuelType}");
        Console.WriteLine($"AC Available : {(IsACAvailable ? "Yes" : "No")}");
    }

    public void StartAirConditioner()
    {
        Console.WriteLine("Car AC started.");
    }
}
