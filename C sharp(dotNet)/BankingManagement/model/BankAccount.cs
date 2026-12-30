
using System;
using System.Collections.Generic;

namespace BankingManagement.Models;

public class BankAccount
{
    // Instance variables
    public long accountNumber;
    public string accountHolderName;
    public decimal balance;
    public string accountType;
    public int age;
    public char gender;
    public bool isActive;

    private string accountPin;

    // Static variables
    public static string bankName = "ABC Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;
    private static readonly HashSet<long> accountNumbers = new();

    // Constant fields
    public const decimal MINIMUM_BALANCE = 500;
    public const decimal MAXIMUM_WITHDRAWAL = 25000;

    // Readonly field
    public readonly DateTime accountCreatedDate;

    // Transaction list
    private readonly List<Transaction> transactions = new();

    private static int nextTransactionId = 1;

    // Constructor
    public BankAccount()
    {
        accountCreatedDate = DateTime.Now;
    }

    // Create account
    public void CreateAccount()
    {
        Console.WriteLine("\n========== CREATE ACCOUNT ==========");

        long number;

        do
        {
            Console.Write("Enter Account Number: ");

            if (long.TryParse(Console.ReadLine(), out number) &&
                ValidateAccountNumber(number))
            {
                accountNumber = number;
                accountNumbers.Add(number);
                break;
            }

            Console.WriteLine("Invalid or duplicate account number.");

        } while (true);

        Console.Write("Enter Account Holder Name: ");
        accountHolderName = Console.ReadLine() ?? "";

        Console.Write("Enter Age: ");

        while (!int.TryParse(Console.ReadLine(), out age) || age < 18)
        {
            Console.Write("Enter a valid age (18 or above): ");
        }

        Console.Write("Enter Gender (M/F/O): ");
        gender = char.ToUpper(Console.ReadKey().KeyChar);
        Console.WriteLine();

        // switch statement
        Console.WriteLine("\nSelect Account Type:");
        Console.WriteLine("1. Savings");
        Console.WriteLine("2. Current");
        Console.WriteLine("3. Salary");

        int choice;

        while (!int.TryParse(Console.ReadLine(), out choice) ||
               choice < 1 || choice > 3)
        {
            Console.Write("Enter a valid choice: ");
        }

        switch (choice)
        {
            case 1:
                accountType = "Savings";
                break;

            case 2:
                accountType = "Current";
                break;

            case 3:
                accountType = "Salary";
                break;
        }

        Console.Write("Set Account PIN: ");
        accountPin = Console.ReadLine() ?? "";

        Console.Write("Enter Initial Deposit: ");

        decimal initialDeposit;

        while (!decimal.TryParse(Console.ReadLine(), out initialDeposit) ||
               initialDeposit < MINIMUM_BALANCE)
        {
            Console.Write("Minimum initial balance is Rs. 500. Enter again: ");
        }

        balance = initialDeposit;
        isActive = true;

        totalAccounts++;

        Console.WriteLine("\nAccount Created Successfully!");
    }

    // Static account number validation
    public static bool ValidateAccountNumber(long number)
    {
        return number >= 1000000000 &&
               number <= 9999999999 &&
               !Program.AccountExists(number);
    }

    // PIN verification using while loop
    public bool VerifyPin()
    {
        int attempts = 0;

        while (attempts < 3)
        {
            Console.Write("Enter Account PIN: ");
            string enteredPin = Console.ReadLine() ?? "";

            if (enteredPin == accountPin)
            {
                Console.WriteLine("Authentication Successful!");
                break;
            }

            attempts++;
            Console.WriteLine($"Incorrect PIN. Attempts left: {3 - attempts}");
        }

        if (attempts == 3)
        {
            Console.WriteLine("Account Temporarily Locked.");
            return false;
        }

        return true;
    }

    // Deposit method
    public void Deposit(decimal amount)
    {
        // if statement
        if (!isActive)
        {
            Console.WriteLine("Account is inactive.");
            return;
        }

        // if-else statement
        if (amount > 0)
        {
            decimal previousBalance = balance;
            balance += amount;

            AddTransaction("Deposit", amount);

            Console.WriteLine("\nDeposit Successful!");
            Console.WriteLine($"Previous Balance: Rs. {previousBalance:N2}");
            Console.WriteLine($"Updated Balance : Rs. {balance:N2}");
        }
        else
        {
            Console.WriteLine("Invalid deposit amount.");
        }
    }

    // Withdrawal method with nested if-else
    public void Withdraw(decimal amount)
    {
        if (!isActive)
        {
            Console.WriteLine("Account is inactive.");
        }
        else
        {
            if (amount > 0)
            {
                if (amount <= MAXIMUM_WITHDRAWAL)
                {
                    if (balance >= amount)
                    {
                        if (balance - amount >= MINIMUM_BALANCE)
                        {
                            balance -= amount;

                            AddTransaction("Withdrawal", amount);

                            Console.WriteLine("Withdrawal Successful!");
                            Console.WriteLine($"Remaining Balance: Rs. {balance:N2}");
                        }
                        else
                        {
                            Console.WriteLine("Minimum balance of Rs. 500 must be maintained.");
                        }
                    }
                    else
                    {
                        Console.WriteLine("Insufficient balance.");
                    }
                }
                else
                {
                    Console.WriteLine("Maximum withdrawal limit is Rs. 25000.");
                }
            }
            else
            {
                Console.WriteLine("Withdrawal amount must be greater than zero.");
            }
        }
    }

    // Check balance
    public decimal CheckBalance()
    {
        return balance;
    }

    // Display account details
    public void DisplayAccountDetails()
    {
        if (!isActive)
        {
            Console.WriteLine("Warning: Account is inactive.");
        }

        Console.WriteLine("\n========== ACCOUNT DETAILS ==========");
        Console.WriteLine($"Bank Name       : {bankName}");
        Console.WriteLine($"Account Number  : {accountNumber}");
        Console.WriteLine($"Account Holder  : {accountHolderName}");
        Console.WriteLine($"Age             : {age}");
        Console.WriteLine($"Gender          : {gender}");
        Console.WriteLine($"Account Type    : {accountType}");
        Console.WriteLine($"Balance         : Rs. {balance:N2}");
        Console.WriteLine($"Account Status  : {(isActive ? "Active" : "Inactive")}");
        Console.WriteLine($"Created Date    : {accountCreatedDate}");

        Console.WriteLine($"Customer Type   : {GetCustomerCategory()}");
    }

    // else-if statement
    public string GetCustomerCategory()
    {
        if (balance >= 100000)
            return "Platinum";
        else if (balance >= 50000)
            return "Gold";
        else if (balance >= 10000)
            return "Silver";
        else
            return "Regular";
    }

    // Add transaction
    private void AddTransaction(string type, decimal amount)
    {
        transactions.Add(
            new Transaction(
                nextTransactionId++,
                type,
                amount,
                balance
            )
        );

        totalTransactions++;
    }

    // Display transactions using foreach
    public void DisplayTransactions()
    {
        Console.WriteLine("\n========== TRANSACTION HISTORY ==========");

        if (transactions.Count == 0)
        {
            Console.WriteLine("No transactions available.");
            return;
        }

        foreach (Transaction transaction in transactions)
        {
            transaction.DisplayTransaction();
        }
    }

    // Switch expression
    public decimal GetInterestRate()
    {
        return accountType switch
        {
            "Savings" => 4.0m,
            "Current" => 0.0m,
            "Salary" => 3.5m,
            _ => 0.0m
        };
    }

    // Calculate interest
    public void CalculateInterest()
    {
        decimal rate = GetInterestRate();

        decimal interest = CalculateAnnualInterest(balance, rate);

        Console.WriteLine($"Interest Rate: {rate}%");
        Console.WriteLine($"Annual Interest: Rs. {interest:N2}");

        // for loop: compound interest projection
        decimal projectedBalance = balance;

        Console.WriteLine("\n5-Year Balance Projection:");

        for (int year = 1; year <= 5; year++)
        {
            projectedBalance += CalculateAnnualInterest(projectedBalance, rate);

            Console.WriteLine($"Year {year}: Rs. {projectedBalance:N2}");
        }
    }

    // Pass by value
    public static decimal CalculateAnnualInterest(
        decimal amount,
        decimal rate)
    {
        decimal interest = amount * rate / 100;
        return interest;
    }

    // ref parameter
    public static void UpdateBalance(ref decimal amount, decimal deposit)
    {
        amount += deposit;
    }

    // out parameters
    public static void CalculateLoanDetails(
        decimal loanAmount,
        decimal annualRate,
        int years,
        out decimal totalInterest,
        out decimal totalRepayment,
        out decimal monthlyInstallment)
    {
        totalInterest = loanAmount * annualRate * years / 100;

        totalRepayment = loanAmount + totalInterest;

        monthlyInstallment = totalRepayment / (years * 12);
    }

    // Transfer money
    public void TransferAmount(BankAccount receiver, decimal amount)
    {
        if (!isActive || !receiver.isActive)
        {
            Console.WriteLine("Both accounts must be active.");
            return;
        }

        if (amount <= 0)
        {
            Console.WriteLine("Invalid transfer amount.");
            return;
        }

        if (balance - amount < MINIMUM_BALANCE)
        {
            Console.WriteLine("Insufficient balance or minimum balance violation.");
            return;
        }

        if (receiver == this)
        {
            Console.WriteLine("Cannot transfer money to the same account.");
            return;
        }

        balance -= amount;
        receiver.balance += amount;

        AddTransaction("Transfer Sent", amount);
        receiver.AddTransaction("Transfer Received", amount);

        Console.WriteLine("Fund Transfer Successful!");
    }

    // Static bank information
    public static void DisplayBankName()
    {
        Console.WriteLine($"Bank Name: {bankName}");
    }

    public static void DisplayBankStatistics()
    {
        Console.WriteLine("\n========== BANK STATISTICS ==========");
        Console.WriteLine($"Bank Name          : {bankName}");
        Console.WriteLine($"Total Accounts     : {totalAccounts}");
        Console.WriteLine($"Total Transactions : {totalTransactions}");
    }
}
