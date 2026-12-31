
using VehicleRentalSystem.Models;

namespace VehicleRentalSystem.Services;

public class RentalService
{
    public List<Vehicle> Vehicles { get; } = new();

    public List<Customer> Customers { get; } = new();

    public List<Rental> Rentals { get; } = new();

    private int nextBookingId = 1001;
    private int nextCustomerId = 1;

    public RentalService()
    {
        // Two Cars
        Vehicles.Add(new Car(
            101, "Hyundai Creta", 1500m,
            "AP39AB1234", 5, "Petrol", true));

        Vehicles.Add(new Car(
            102, "Tata Nexon", 1300m,
            "AP39CD1234", 5, "Diesel", true));

        // Two Bikes
        Vehicles.Add(new Bike(
            103, "Royal Enfield", 500m,
            "AP39EF1234", 350, true, 35m));

        Vehicles.Add(new Bike(
            104, "Honda Activa", 300m,
            "AP39GH1234", 110, true, 45m));

        // Two Trucks
        Vehicles.Add(new Truck(
            105, "Tata Truck", 3000m,
            "AP39IJ1234", 10m, 10, 15m));

        Vehicles.Add(new Truck(
            106, "Ashok Leyland", 3500m,
            "AP39KL1234", 15m, 12, 20m));
    }

    // Register customer
    public Customer RegisterCustomer(
        string customerName,
        string email,
        string phoneNumber,
        int age,
        string city)
    {
        Customer customer = new();

        customer.CustomerId = nextCustomerId++;

        customer.RegisterCustomer(
            customerName: customerName,
            email: email,
            phoneNumber: phoneNumber,
            age: age,
            city: city);

        Customers.Add(customer);

        return customer;
    }

    // Method overloading: static CalculateBill methods
    public static decimal CalculateBill(decimal price)
    {
        return price + Vehicle.CalculateGST(price);
    }

    public static decimal CalculateBill(decimal price, int days)
    {
        decimal amount = price * days;
        return amount + Vehicle.CalculateGST(amount);
    }

    public static decimal CalculateBill(
        decimal price,
        int days,
        decimal discount)
    {
        decimal amount = price * days;

        decimal discountAmount = amount * discount / 100;

        decimal taxableAmount = amount - discountAmount;

        return taxableAmount + Vehicle.CalculateGST(taxableAmount);
    }

    // Method overloading: SearchVehicle
    public Vehicle? SearchVehicle(int vehicleId)
    {
        return Vehicles.FirstOrDefault(
            v => v.VehicleId == vehicleId);
    }

    public Vehicle? SearchVehicle(string vehicleName)
    {
        return Vehicles.FirstOrDefault(
            v => v.VehicleName.Contains(
                vehicleName,
                StringComparison.OrdinalIgnoreCase));
    }

    public List<Vehicle> SearchVehicle(decimal maximumRentalPrice)
    {
        return Vehicles
            .Where(v => v.RentalPricePerDay <= maximumRentalPrice)
            .ToList();
    }

    // Method overloading: DisplayBooking
    public void DisplayBooking(int bookingId, string customerName)
    {
        Console.WriteLine($"Booking ID: {bookingId}");
        Console.WriteLine($"Customer: {customerName}");
    }

    public void DisplayBooking(string customerName, int bookingId)
    {
        Console.WriteLine($"Customer: {customerName}");
        Console.WriteLine($"Booking ID: {bookingId}");
    }

    // params parameter
    public decimal CalculateTotalAdditionalCharges(
        params decimal[] charges)
    {
        decimal total = 0;

        foreach (decimal charge in charges)
        {
            total += charge;
        }

        return total;
    }

    // Optional parameters
    public Rental? BookVehicle(
        int vehicleId,
        string customerName,
        int rentalDays = 1,
        bool insuranceRequired = false,
        decimal discountPercentage = 0)
    {
        Vehicle? vehicle = SearchVehicle(vehicleId);

        if (vehicle == null)
        {
            Console.WriteLine("Vehicle not found.");
            return null;
        }

        if (!vehicle.IsAvailable)
        {
            Console.WriteLine("Vehicle is not available.");
            return null;
        }

        if (!Vehicle.ValidateRentalDays(rentalDays))
        {
            Console.WriteLine("Rental duration must be between 1 and 30 days.");
            return null;
        }

        if (discountPercentage < 0 || discountPercentage > 100)
        {
            Console.WriteLine("Invalid discount percentage.");
            return null;
        }

        Customer? customer = Customers.FirstOrDefault(
            c => c.CustomerName.Equals(
                customerName,
                StringComparison.OrdinalIgnoreCase));

        if (customer == null)
        {
            Console.WriteLine("Customer not found. Register the customer first.");
            return null;
        }

        decimal additionalCharges = 0;

        if (insuranceRequired)
        {
            additionalCharges += 500m;
        }

        Rental rental = new(
            nextBookingId++,
            vehicle,
            customer,
            rentalDays,
            discountPercentage,
            additionalCharges);

        vehicle.RentVehicle();

        Rentals.Add(rental);

        Vehicle.totalBookings++;
        Vehicle.totalRevenue += rental.FinalAmount;

        rental.DisplayInvoice();

        Console.WriteLine("Vehicle Booked Successfully!");

        return rental;
    }

    // Return vehicle
    public void ReturnVehicle(int bookingId)
    {
        Rental? rental = Rentals.FirstOrDefault(
            r => r.BookingId == bookingId && !r.IsReturned);

        if (rental == null)
        {
            Console.WriteLine("Active booking not found.");
            return;
        }

        rental.Vehicle.ReturnVehicle();

        rental.IsReturned = true;

        Console.WriteLine("Booking returned successfully.");
    }

    public void DisplayAllVehicles()
    {
        foreach (Vehicle vehicle in Vehicles)
        {
            vehicle.DisplayVehicleDetails();
        }
    }

    public void DisplayAvailableVehicles()
    {
        foreach (Vehicle vehicle in Vehicles)
        {
            if (vehicle.IsAvailable)
            {
                vehicle.DisplayVehicleDetails();
            }
        }
    }

    public void DisplayBookingHistory()
    {
        if (Rentals.Count == 0)
        {
            Console.WriteLine("No booking history available.");
            return;
        }

        foreach (Rental rental in Rentals)
        {
            Console.WriteLine("----------------------------------");
            Console.WriteLine($"Booking ID: {rental.BookingId}");
            Console.WriteLine($"Customer: {rental.Customer.CustomerName}");
            Console.WriteLine($"Vehicle: {rental.Vehicle.VehicleName}");
            Console.WriteLine($"Days: {rental.RentalDays}");
            Console.WriteLine($"Amount: Rs. {rental.FinalAmount:N2}");
            Console.WriteLine($"Returned: {rental.IsReturned}");
        }
    }
}
