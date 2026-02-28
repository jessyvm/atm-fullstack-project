package com.example.demo;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/atm")
public class ATMController {

    private double balance = 1000.0;

    @GetMapping("/login")
    public String login(@RequestParam String cardNumber, @RequestParam String pin) {

        if(cardNumber.equals("12345678") && pin.equals("1234")) {
            return "Login Successful";
        } else {
            return "Invalid card or PIN";
        }
    }

    @GetMapping("/balance")
    public String checkBalance() {
        return "Current Balance: ₹" + balance;
    }

    @GetMapping("/deposit")
    public String deposit(@RequestParam double amount) {
        balance += amount;
        return "Deposited ₹" + amount + ". New Balance: ₹" + balance;
    }

    @GetMapping("/withdraw")
    public String withdraw(@RequestParam double amount) {

        if(amount > balance) {
            return "Insufficient balance!";
        }

        balance -= amount;
        return "Withdrawn ₹" + amount + ". Remaining Balance: ₹" + balance;
    }
}
