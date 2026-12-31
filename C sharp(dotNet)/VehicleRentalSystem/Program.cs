
using VehicleRentalSystem.Models;
using VehicleRentalSystem.Services;
using VehicleRentalSystem.Configuration;

namespace VehicleRentalSystem;

class Program
{
    static RentalService service = new();

    static void Main(string[] args)
    {
        Console.WriteLine("========================================");
        Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
        Console.WriteLine("========================================");

        Vehicle.DisplayCompanyDetails();

        DemonstrateConstructors();
        DemonstrateMethodParameters();
        DemonstrateTypeCasting();
        DemonstratePolymorphism();
        DemonstrateMethodOverloading();

        int choice;

        do
        {
            DisplayMenu();

            Console.Write("Enter your choice: ");

            if (!int.TryParse(Console.ReadLine(), out choice))
            {
                Console.WriteLine("Enter a valid numeric choice.");
                continue;
            }

            switch (choice)
            {
                case 1:
                    AddVehicle();
                    break;

                case 2:
                    service.DisplayAllVehicles();
                    break;

                case 3:
                    service.DisplayAvailableVehicles();
                    break;

                case 4:
                    RegisterCustomer();
                    break;

                case 5:
                    SearchVehicle();
                    break;

                case 6:
                    BookVehicle();
                    break;

                case 7:
                    ReturnVehicle();
                    break;

                case 8:
                    CalculateBill();
                    break;

                case 9:
                    service.DisplayBookingHistory();
                    break;

                case 10:
                    Vehicle.DisplayStatistics();
                    break;

                case 11:
                    Console.WriteLine("Thank you for using ABC Vehicle Rentals!");
                    break;

                default:
                    Console.WriteLine("Invalid option. Please try again.");
                    break;
            }

        } while (choice != 11);

        Console.WriteLine("Press any key to close...");
        Console.ReadKey();
    }

    static void DisplayMenu()
    {
        Console.WriteLine("\n========================================");
        Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
        Console.WriteLine("========================================");

        Console.WriteLine("1. Add Vehicle");
        Console.WriteLine("2. Display All Vehicles");
        Console.WriteLine("3. Display Available Vehicles");
        Console.WriteLine("4. Register Customer");
        Console.WriteLine("5. Search Vehicle");
        Console.WriteLine("6. Book Vehicle");
        Console.WriteLine("7. Return Vehicle");
        Console.WriteLine("8. Calculate Rental Bill");
        Console.WriteLine("9. Display Booking History");
        Console.WriteLine("10. Display Company Statistics");
        Console.WriteLine("11. Exit");
    }

    // Add vehicle
    static void AddVehicle()
    {
        Console.WriteLine("\n1. Car");
        Console.WriteLine("2. Bike");
        Console.WriteLine("3. Truck");

        Console.Write("Select vehicle type: ");

        if (!int.TryParse(Console.ReadLine(), out int type))
        {
            Console.WriteLine("Invalid selection.");
            return;
        }

        Console.Write("Enter Vehicle ID: ");

        if (!int.TryParse(Console.ReadLine(), out int id) ||
            id <= 0 || service.SearchVehicle(id) != null)
        {
            Console.WriteLine("Invalid or duplicate vehicle ID.");
            return;
        }

        Console.Write("Enter Vehicle Name: ");
        string name = Console.ReadLine() ?? "";

        Console.Write("Enter Registration Number: ");
        string registration = Console.ReadLine() ?? "";

        Console.Write("Enter Rental Price Per Day: ");

        if (!decimal.TryParse(Console.ReadLine(), out decimal price) ||
            price <= 0)
        {
            Console.WriteLine("Invalid rental price.");
            return;
        }

        switch (type)
        {
            case 1:
                Console.Write("Enter Number of Seats: ");
                if (!int.TryParse(Console.ReadLine(), out int seats) ||
                    seats <= 0)
                {
                    Console.WriteLine("Invalid seat count.");
                    return;
                }

                Console.Write("Enter Fuel Type: ");
                string fuel = Console.ReadLine() ?? "";

                Console.Write("Is AC Available? (y/n): ");
                bool ac = Console.ReadLine()?.ToLower() == "y";

                service.Vehicles.Add(new Car(
                    id, name, price, registration,
                    seats, fuel, ac));

                break;

            case 2:
                Console.Write("Enter Engine Capacity: ");
                if (!int.TryParse(Console.ReadLine(), out int engine) ||
                    engine <= 0)
                {
                    Console.WriteLine("Invalid engine capacity.");
                    return;
                }

                Console.Write("Is Helmet Available? (y/n): ");
                bool helmet = Console.ReadLine()?.ToLower() == "y";

                Console.Write("Enter Mileage: ");
                if (!decimal.TryParse(Console.ReadLine(), out decimal mileage) ||
                    mileage <= 0)
                {
                    Console.WriteLine("Invalid mileage.");
                    return;
                }

                service.Vehicles.Add(new Bike(
                    id, name, price, registration,
                    engine, helmet, mileage));

                break;

            case 3:
                Console.Write("Enter Loading Capacity: ");
                if (!decimal.TryParse(Console.ReadLine(), out decimal capacity) ||
                    capacity <= 0)
                {
                    Console.WriteLine("Invalid capacity.");
                    return;
                }

                Console.Write("Enter Number of Wheels: ");
                if (!int.TryParse(Console.ReadLine(), out int wheels) ||
                    wheels <= 0)
                {
                    Console.WriteLine("Invalid wheel count.");
                    return;
                }

                Console.Write("Enter Maximum Load: ");
                if (!decimal.TryParse(Console.ReadLine(), out decimal load) ||
                    load <= 0)
                {
                    Console.WriteLine("Invalid maximum load.");
                    return;
                }

                service.Vehicles.Add(new Truck(
                    id, name, price, registration,
                    capacity, wheels, load));

                break;

            default:
                Console.WriteLine("Invalid vehicle type.");
                return;
        }

        Console.WriteLine("Vehicle added successfully!");
    }

    // Register customer
    static void RegisterCustomer()
    {
        Console.WriteLine("\n========== CUSTOMER REGISTRATION ==========");

        Console.Write("Enter Customer Name: ");
        string name = Console.ReadLine() ?? "";

        Console.Write("Enter Email: ");
        string email = Console.ReadLine() ?? "";

        Console.Write("Enter Phone Number: ");
        string phone = Console.ReadLine() ?? "";

        Console.Write("Enter Age: ");

        if (!int.TryParse(Console.ReadLine(), out int age) || age < 18)
        {
            Console.WriteLine("Customer must be at least 18 years old.");
            return;
        }

        Console.Write("Enter City: ");
        string city = Console.ReadLine() ?? "";

        Console.Write("Set a four-digit PIN: ");
        string pin = Console.ReadLine() ?? "";

        Customer customer = service.RegisterCustomer(
            customerName: name,
            email: email,
            phoneNumber: phone,
            age: age,
            city: city);

        customer.CustomerPin = pin;

        Console.WriteLine($"Customer ID: {customer.CustomerId}");
    }

    // Search vehicle
    static void SearchVehicle()
    {
        Console.WriteLine("\n1. Search by ID");
        Console.WriteLine("2. Search by Name");
        Console.WriteLine("3. Search by Maximum Daily Price");

        Console.Write("Enter choice: ");

        if (!int.TryParse(Console.ReadLine(), out int choice))
        {
            Console.WriteLine("Invalid choice.");
            return;
        }

        switch (choice)
        {
            case 1:
                Console.Write("Enter Vehicle ID: ");

                if (int.TryParse(Console.ReadLine(), out int id))
                {
                    Vehicle? vehicle = service.SearchVehicle(id);
                    vehicle?.DisplayVehicleDetails();

                    if (vehicle == null)
                        Console.WriteLine("Vehicle not found.");
                }
                break;

            case 2:
                Console.Write("Enter Vehicle Name: ");
                string name = Console.ReadLine() ?? "";

                Vehicle? found = service.SearchVehicle(name);

                if (found != null)
                    found.DisplayVehicleDetails();
                else
                    Console.WriteLine("Vehicle not found.");

                break;

            case 3:
                Console.Write("Enter Maximum Daily Price: ");

                if (decimal.TryParse(Console.ReadLine(), out decimal maxPrice))
                {
                    List<Vehicle> results = service.SearchVehicle(maxPrice);

                    foreach (Vehicle vehicle in results)
                    {
                        vehicle.DisplayVehicleDetails();
                    }

                    if (results.Count == 0)
                        Console.WriteLine("No matching vehicles found.");
                }
                break;

            default:
                Console.WriteLine("Invalid search option.");
                break;
        }
    }

    // Book vehicle
    static void BookVehicle()
    {
        Console.Write("Enter Vehicle ID: ");

        if (!int.TryParse(Console.ReadLine(), out int id))
            return;

        Console.Write("Enter Customer Name: ");
        string customerName = Console.ReadLine() ?? "";

        Console.Write("Enter Rental Days (leave blank for 1): ");
        string daysInput = Console.ReadLine() ?? "";

        int days = 1;

        if (!string.IsNullOrWhiteSpace(daysInput) &&
            !int.TryParse(daysInput, out days))
        {
            Console.WriteLine("Invalid rental days.");
            return;
        }

        Console.Write("Insurance Required? (y/n): ");
        bool insurance = Console.ReadLine()?.ToLower() == "y";

        Console.Write("Discount Percentage (leave blank for 0): ");
        string discountInput = Console.ReadLine() ?? "";

        decimal discount = 0;

        if (!string.IsNullOrWhiteSpace(discountInput) &&
            !decimal.TryParse(discountInput, out discount))
        {
            Console.WriteLine("Invalid discount.");
            return;
        }

        // Optional parameters with named arguments
        service.BookVehicle(
            vehicleId: id,
            customerName: customerName,
            rentalDays: days,
            insuranceRequired: insurance,
            discountPercentage: discount);
    }

    // Return vehicle
    static void ReturnVehicle()
    {
        Console.Write("Enter Booking ID: ");

        if (int.TryParse(Console.ReadLine(), out int bookingId))
        {
            service.ReturnVehicle(bookingId);
        }
        else
        {
            Console.WriteLine("Invalid booking ID.");
        }
    }

    // Calculate rental bill
    static void CalculateBill()
    {
        Console.Write("Enter Daily Rental Price: ");

        if (!decimal.TryParse(Console.ReadLine(), out decimal price) ||
            price <= 0)
        {
            Console.WriteLine("Invalid price.");
            return;
        }

        Console.Write("Enter Rental Days: ");

        if (!int.TryParse(Console.ReadLine(), out int days) ||
            !Vehicle.ValidateRentalDays(days))
        {
            Console.WriteLine("Rental days must be between 1 and 30.");
            return;
        }

        Vehicle.CalculateRentalBill(
            price,
            days,
            out decimal baseAmount,
            out decimal gst,
            out decimal finalAmount);

        Console.WriteLine($"Base Amount : Rs. {baseAmount:N2}");
        Console.WriteLine($"GST         : Rs. {gst:N2}");
        Console.WriteLine($"Final Amount: Rs. {finalAmount:N2}");
    }

    // Constructor demonstrations
    static void DemonstrateConstructors()
    {
        Console.WriteLine("\n========== CONSTRUCTOR DEMO ==========");

        Vehicle defaultVehicle = new();

        Vehicle parameterizedVehicle =
            new(200, "Demo Vehicle", 1000m);

        Vehicle twoParameterVehicle =
            new(201, "Demo Bike");

        Vehicle copiedVehicle =
            new(parameterizedVehicle);

        Console.WriteLine($"Default Vehicle: {defaultVehicle.VehicleName}");
        Console.WriteLine($"Parameterized Vehicle: {parameterizedVehicle.VehicleName}");
        Console.WriteLine($"Copied Vehicle ID: {copiedVehicle.VehicleId}");

        // Private constructor demonstration
        RentalConfiguration configuration =
            RentalConfiguration.CreateConfiguration();

        Console.WriteLine($"Maximum Rental Days: {configuration.MaximumRentalDays}");
    }

    // Method parameter demonstrations
    static void DemonstrateMethodParameters()
    {
        Console.WriteLine("\n========== METHOD PARAMETERS DEMO ==========");

        // out parameter
        Vehicle.CalculateRentalBill(
            1000m,
            5,
            out decimal baseAmount,
            out decimal gstAmount,
            out decimal finalAmount);

        Console.WriteLine($"Base Amount: Rs. {baseAmount}");
        Console.WriteLine($"GST Amount: Rs. {gstAmount}");
        Console.WriteLine($"Final Amount: Rs. {finalAmount}");

        // in parameter
        decimal price = 1500m;
        Vehicle.DisplayRentalPrice(in price);

        // params parameter
        Console.WriteLine("\nAdditional Charges:");

        Console.WriteLine(service.CalculateTotalAdditionalCharges());
        Console.WriteLine(service.CalculateTotalAdditionalCharges(100m, 500m));
        Console.WriteLine(service.CalculateTotalAdditionalCharges(100m, 500m, 200m));
        Console.WriteLine(service.CalculateTotalAdditionalCharges(
            100m, 200m, 300m, 400m, 500m));

        // Named arguments
        Customer customer = new();

        customer.RegisterCustomer(
            city: "Vijayawada",
            age: 22,
            phoneNumber: "9000000000",
            email: "sample@example.com",
            customerName: "Sample Customer");
    }

    // Type casting demonstrations
    static void DemonstrateTypeCasting()
    {
        Console.WriteLine("\n========== TYPE CASTING DEMO ==========");

        // Implicit casting
        byte byteValue = 100;
        int intValue = byteValue;

        int number = 1000;
        long longValue = number;

        int integer = 25;
        double doubleValue = integer;

        char character = 'A';
        int characterCode = character;

        Console.WriteLine("\nImplicit Casting:");
        Console.WriteLine($"byte to int: {byteValue} -> {intValue}");
        Console.WriteLine($"int to long: {number} -> {longValue}");
        Console.WriteLine($"int to double: {integer} -> {doubleValue}");
        Console.WriteLine($"char to int: {character} -> {characterCode}");

        // Explicit casting
        double decimalNumber = 123.75;
        int convertedInteger = (int)decimalNumber;

        decimal decimalValue = 500.95m;
        int convertedDecimal = (int)decimalValue;

        long largeNumber = 123456;
        int convertedLong = (int)largeNumber;

        int asciiValue = 65;
        char convertedCharacter = (char)asciiValue;

        Console.WriteLine("\nExplicit Casting:");
        Console.WriteLine($"double to int: {decimalNumber} -> {convertedInteger}");
        Console.WriteLine($"decimal to int: {decimalValue} -> {convertedDecimal}");
        Console.WriteLine($"long to int: {largeNumber} -> {convertedLong}");
        Console.WriteLine($"int to char: {asciiValue} -> {convertedCharacter}");
    }

    // Upcasting and downcasting
    static void DemonstratePolymorphism()
    {
        Console.WriteLine("\n========== POLYMORPHISM DEMO ==========");

        Car car = new(
            301, "Hyundai Creta", 1500m,
            "AP01AA1111", 5, "Petrol", true);

        Bike bike = new(
            302, "Royal Enfield", 500m,
            "AP01BB2222", 350, true, 35m);

        Truck truck = new(
            303, "Tata Truck", 3000m,
            "AP01CC3333", 10m, 10, 15m);

        // Upcasting
        Vehicle vehicle1 = car;
        Vehicle vehicle2 = bike;
        Vehicle vehicle3 = truck;

        vehicle1.DisplayVehicleDetails();
        vehicle2.DisplayVehicleDetails();
        vehicle3.DisplayVehicleDetails();

        Console.WriteLine("\nRuntime Polymorphism:");

        Console.WriteLine($"Car Rental: Rs. {vehicle1.CalculateRental(2)}");
        Console.WriteLine($"Bike Rental: Rs. {vehicle2.CalculateRental(2)}");
        Console.WriteLine($"Truck Rental: Rs. {vehicle3.CalculateRental(2)}");

        // Downcasting using pattern matching
        if (vehicle1 is Car actualCar)
        {
            actualCar.StartAirConditioner();
        }

        if (vehicle2 is Bike actualBike)
        {
            actualBike.StartBike();
        }

        if (vehicle3 is Truck actualTruck)
        {
            actualTruck.LoadGoods();
        }
    }

    // Method overloading demonstrations
    static void DemonstrateMethodOverloading()
    {
        Console.WriteLine("\n========== METHOD OVERLOADING DEMO ==========");

        Console.WriteLine(RentalService.CalculateBill(1000m));
        Console.WriteLine(RentalService.CalculateBill(1000m, 5));
        Console.WriteLine(RentalService.CalculateBill(1000m, 5, 10m));

        service.DisplayBooking(1001, "Sample Customer");
        service.DisplayBooking("Sample Customer", 1002);
    }
}

