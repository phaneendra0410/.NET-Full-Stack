
namespace VehicleRentalSystem.Configuration;

public class RentalConfiguration
{
    public decimal DefaultDiscount { get; private set; }

    public int MaximumRentalDays { get; private set; }

    private RentalConfiguration()
    {
        DefaultDiscount = 0;
        MaximumRentalDays = 30;
    }

    public static RentalConfiguration CreateConfiguration()
    {
        return new RentalConfiguration();
    }
}
