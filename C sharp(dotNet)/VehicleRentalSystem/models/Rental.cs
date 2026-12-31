
namespace VehicleRentalSystem.Models;

public class Rental
{
    public int BookingId { get; set; }

    public Vehicle Vehicle { get; set; }

    public Customer Customer { get; set; }

    public int RentalDays { get; set; }

    public decimal DiscountPercentage { get; set; }

    public decimal BaseAmount { get; set; }

    public decimal AdditionalCharges { get; set; }

    public decimal DiscountAmount { get; set; }

    public decimal GSTAmount { get; set; }

    public decimal FinalAmount { get; set; }

    public DateTime BookingDate { get; set; }

    public bool IsReturned { get; set; }

    public Rental(
        int bookingId,
        Vehicle vehicle,
        Customer customer,
        int rentalDays,
        decimal discountPercentage,
        decimal additionalCharges)
    {
        BookingId = bookingId;
        Vehicle = vehicle;
        Customer = customer;
        RentalDays = rentalDays;
        DiscountPercentage = discountPercentage;
        AdditionalCharges = additionalCharges;
        BookingDate = DateTime.Now;
        IsReturned = false;

        // Includes the vehicle-specific fixed charge.
        BaseAmount = vehicle.CalculateRental(rentalDays);

        decimal subtotal = BaseAmount + AdditionalCharges;

        DiscountAmount = subtotal * DiscountPercentage / 100;

        decimal taxableAmount = subtotal - DiscountAmount;

        GSTAmount = Vehicle.CalculateGST(taxableAmount);

        FinalAmount = taxableAmount + GSTAmount;
    }

    public void DisplayInvoice()
    {
        Console.WriteLine("\n========================================");
        Console.WriteLine("             RENTAL INVOICE");
        Console.WriteLine("========================================");

        Console.WriteLine($"Booking ID          : {BookingId}");
        Console.WriteLine($"Customer Name       : {Customer.CustomerName}");
        Console.WriteLine($"Vehicle Name        : {Vehicle.VehicleName}");
        Console.WriteLine($"Rental Days         : {RentalDays}");

        Console.WriteLine($"Base Rental Amount  : Rs. {BaseAmount:N2}");
        Console.WriteLine($"Additional Charges  : Rs. {AdditionalCharges:N2}");
        Console.WriteLine($"Subtotal            : Rs. {(BaseAmount + AdditionalCharges):N2}");
        Console.WriteLine($"Discount            : Rs. {DiscountAmount:N2}");
        Console.WriteLine($"GST                 : Rs. {GSTAmount:N2}");

        Console.WriteLine("----------------------------------------");
        Console.WriteLine($"Final Rental Amount : Rs. {FinalAmount:N2}");
        Console.WriteLine("----------------------------------------");
    }
}
