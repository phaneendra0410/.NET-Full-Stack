
using System;
using System.Collections.Generic;
using BankingManagement.Models;

namespace BankingManagement;

class Program
{
    public static List<BankAccount> accounts = new();

    
    static void Main(string[] args)
{
    DemonstratePassByValue();
    Console.Clear();

    Console.WriteLine("WELCOME TO BANKING SYSTEM");

        // Create two objects using user input
        Console.WriteLine("\nCreate First Bank Account");
        BankAccount account1 = new BankAccount();
        account1.CreateAccount();
        accounts.Add(account1);

        Console.WriteLine("\nCreate Second Bank Account");
        BankAccount account2 = new BankAccount();
        account2.CreateAccount();
        accounts.Add(account2);

        // Demonstrate separate instance variables
        Console.WriteLine("\nAccount 1 Holder: " + account1.accountHolderName);
        Console.WriteLine("Account 2 Holder: " + account2.accountHolderName);

        // Demonstrate shared static variable
        BankAccount.DisplayBankName();
        Console.WriteLine($"Total Accounts: {BankAccount.totalAccounts}");

        // Demonstrate Console.Read()
        DemonstrateConsoleRead();

        // Demonstrate ref parameter
        DemonstrateRefParameter();

        // Demonstrate out parameter
        DemonstrateOutParameter();

        // Banking menu
        int choice;

        do
        {
            Console.WriteLine();
            BankAccount.DisplayBankName();
            DisplayMenu();

            Console.Write("Enter your choice: ");

            if (!int.TryParse(Console.ReadLine(), out choice))
            {
                Console.WriteLine("Please enter a valid number.");
                continue;
            }

            switch (choice)
            {
                case 1:
                    CreateNewAccount();
                    break;

                case 2:
                    DepositOperation();
                    break;

                case 3:
                    WithdrawOperation();
                    break;

                case 4:
                    CheckBalanceOperation();
                    break;

                case 5:
                    DisplayAccountOperation();
                    break;

                case 6:
                    DisplayTransactionOperation();
                    break;

                case 7:
                    InterestOperation();
                    break;

                case 8:
                    TransferOperation();
                    break;

                case 9:
                    BankAccount.DisplayBankStatistics();
                    break;

                case 10:
                    Console.WriteLine("Thank you for using ABC Bank!");
                    break;

                default:
                    Console.WriteLine("Invalid menu option. Try again.");
                    break;
            }

        } while (choice != 10);

        Console.WriteLine("\nPress any key to close...");
        Console.ReadKey();
    }

    // Static menu method
    public static void DisplayMenu()
    {
        Console.WriteLine("====================================");
        Console.WriteLine("       BANKING MANAGEMENT SYSTEM");
        Console.WriteLine("====================================");
        Console.WriteLine("1. Create Bank Account");
        Console.WriteLine("2. Deposit Amount");
        Console.WriteLine("3. Withdraw Amount");
        Console.WriteLine("4. Check Balance");
        Console.WriteLine("5. Display Account Details");
        Console.WriteLine("6. Display Transaction History");
        Console.WriteLine("7. Calculate Interest");
        Console.WriteLine("8. Transfer Amount");
        Console.WriteLine("9. Display Bank Statistics");
        Console.WriteLine("10. Exit");
        Console.WriteLine("====================================");
    }

    // Check duplicate account numbers
    public static bool AccountExists(long number)
    {
        foreach (BankAccount account in accounts)
        {
            if (account.accountNumber == number)
            {
                return true;
            }
        }

        return false;
    }

    // Create account
    static void CreateNewAccount()
    {
        BankAccount account = new BankAccount();
        account.CreateAccount();
        accounts.Add(account);
    }

    // Select account
    static BankAccount? SelectAccount()
    {
        Console.Write("\nEnter Account Number: ");

        if (!long.TryParse(Console.ReadLine(), out long number))
        {
            Console.WriteLine("Invalid account number.");
            return null;
        }

        foreach (BankAccount account in accounts)
        {
            if (account.accountNumber == number)
            {
                if (account.VerifyPin())
                    return account;

                return null;
            }
        }

        Console.WriteLine("Account not found.");
        return null;
    }

    // Deposit operation
    static void DepositOperation()
    {
        BankAccount? account = SelectAccount();

        if (account == null)
            return;

        Console.Write("How many deposit amounts do you want to process? ");

        if (!int.TryParse(Console.ReadLine(), out int count) || count <= 0)
        {
            Console.WriteLine("Invalid count.");
            return;
        }

        // Demonstrate continue
        for (int i = 1; i <= count; i++)
        {
            Console.Write($"Enter deposit amount {i}: ");

            if (!decimal.TryParse(Console.ReadLine(), out decimal amount) ||
                amount <= 0)
            {
                Console.WriteLine("Invalid amount. Skipping this transaction.");
                continue;
            }

            account.Deposit(amount);
        }
    }

    // Withdrawal operation
    static void WithdrawOperation()
    {
        BankAccount? account = SelectAccount();

        if (account == null)
            return;

        Console.Write("Enter withdrawal amount: ");

        if (decimal.TryParse(Console.ReadLine(), out decimal amount))
        {
            account.Withdraw(amount);
        }
        else
        {
            Console.WriteLine("Invalid amount.");
        }
    }

    // Check balance
    static void CheckBalanceOperation()
    {
        BankAccount? account = SelectAccount();

        if (account == null)
            return;

        Console.WriteLine($"Current Balance: Rs. {account.CheckBalance():N2}");
    }

    // Display account details
    static void DisplayAccountOperation()
    {
        BankAccount? account = SelectAccount();

        if (account == null)
            return;

        account.DisplayAccountDetails();
    }

    // Display transactions
    static void DisplayTransactionOperation()
    {
        BankAccount? account = SelectAccount();

        if (account == null)
            return;

        account.DisplayTransactions();
    }

    // Calculate interest
    static void InterestOperation()
    {
        BankAccount? account = SelectAccount();

        if (account == null)
            return;

        account.CalculateInterest();
    }

    // Transfer money
    static void TransferOperation()
    {
        Console.WriteLine("\nSender Account Details");
        BankAccount? sender = SelectAccount();

        if (sender == null)
            return;

        Console.Write("\nEnter Receiver Account Number: ");

        if (!long.TryParse(Console.ReadLine(), out long receiverNumber))
        {
            Console.WriteLine("Invalid receiver account number.");
            return;
        }

        BankAccount? receiver = null;

        foreach (BankAccount account in accounts)
        {
            if (account.accountNumber == receiverNumber)
            {
                receiver = account;
                break;
            }
        }

        if (receiver == null)
        {
            Console.WriteLine("Receiver account not found.");
            return;
        }

        Console.Write("Enter transfer amount: ");

        if (decimal.TryParse(Console.ReadLine(), out decimal amount))
        {
            sender.TransferAmount(receiver, amount);
        }
        else
        {
            Console.WriteLine("Invalid transfer amount.");
        }
    }

    // Demonstrate Console.Read()
    static void DemonstrateConsoleRead()
    {
        Console.Write("\nEnter one character to demonstrate Console.Read(): ");

        int characterValue = Console.Read();

        Console.WriteLine($"\nInteger value of entered character: {characterValue}");

        // Consume the remaining newline
        while (Console.Read() != '\n')
        {
        }
    }

    // Demonstrate ref parameter
    static void DemonstrateRefParameter()
    {
        Console.WriteLine("\n========== REF PARAMETER DEMO ==========");

        decimal balance = 5000;
        decimal deposit = 2000;

        Console.WriteLine($"Original Balance: Rs. {balance}");

        BankAccount.UpdateBalance(ref balance, deposit);

        Console.WriteLine($"Updated Balance: Rs. {balance}");
    }

    // Demonstrate out parameter
    static void DemonstrateOutParameter()
    {
        Console.WriteLine("\n========== OUT PARAMETER DEMO ==========");

        decimal loanAmount = 100000;
        decimal rate = 10;
        int years = 2;

        BankAccount.CalculateLoanDetails(
            loanAmount,
            rate,
            years,
            out decimal interest,
            out decimal repayment,
            out decimal monthlyInstallment
        );

        Console.WriteLine($"Loan Amount: Rs. {loanAmount}");
        Console.WriteLine($"Interest: Rs. {interest}");
        Console.WriteLine($"Total Repayment: Rs. {repayment}");
        Console.WriteLine($"Monthly Installment: Rs. {monthlyInstallment}");
    }
    static void DemonstratePassByValue()
{
    decimal originalBalance = 10000;
    decimal rate = 4;

    decimal interest =
        BankAccount.CalculateAnnualInterest(originalBalance, rate);

    Console.WriteLine("\n========== PASS BY VALUE ==========");
    Console.WriteLine($"Original Balance: Rs. {originalBalance}");
    Console.WriteLine($"Interest Amount: Rs. {interest}");
    Console.WriteLine($"Balance After Calculation: Rs. {originalBalance}");
}
}
