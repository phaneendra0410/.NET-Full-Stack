
namespace BankingManagement.Models;

public class Transaction
{
    public int TransactionId { get; set; }
    public string TransactionType { get; set; }
    public decimal Amount { get; set; }
    public DateTime TransactionDate { get; set; }
    public decimal RemainingBalance { get; set; }

    public Transaction(
        int id,
        string type,
        decimal amount,
        decimal remainingBalance)
    {
        TransactionId = id;
        TransactionType = type;
        Amount = amount;
        TransactionDate = DateTime.Now;
        RemainingBalance = remainingBalance;
    }

    public void DisplayTransaction()
    {
        Console.WriteLine("------------------------------------");
        Console.WriteLine($"Transaction ID   : {TransactionId}");
        Console.WriteLine($"Transaction Type : {TransactionType}");
        Console.WriteLine($"Amount           : Rs. {Amount:N2}");
        Console.WriteLine($"Date             : {TransactionDate}");
        Console.WriteLine($"Remaining Balance: Rs. {RemainingBalance:N2}");
    }
}
