package com.example.library.controller;

import com.example.library.domain.Book;
import com.example.library.domain.Loan;
import com.example.library.domain.User;
import com.example.library.repository.BookRepository;
import com.example.library.repository.LoanRepository;
import com.example.library.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/loans")
public class LoanController {

    private final LoanRepository loanRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public LoanController(LoanRepository loanRepository, BookRepository bookRepository, UserRepository userRepository) {
        this.loanRepository = loanRepository;
        this.bookRepository = bookRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<Loan> listLoans() {
        return loanRepository.findAll();
    }

    @GetMapping("/user/{userId}")
    public List<Loan> listLoansByUser(@PathVariable Long userId) {
        return loanRepository.findByUserId(userId);
    }

    @PostMapping
    public ResponseEntity<?> createLoan(@RequestBody Loan loan) {
        Book book = bookRepository.findById(loan.getBook().getId()).orElse(null);
        User user = userRepository.findById(loan.getUser().getId()).orElse(null);
        if (book == null || user == null) {
            return ResponseEntity.badRequest().body("Invalid book or user");
        }
        if (!book.isAvailable()) {
            return ResponseEntity.badRequest().body("Book is not available");
        }
        book.setAvailable(false);
        bookRepository.save(book);
        loan.setLoanDate(LocalDate.now());
        loan.setDueDate(LocalDate.now().plusDays(7));
        return ResponseEntity.ok(loanRepository.save(loan));
    }

    @PutMapping("/{id}/return")
    public ResponseEntity<?> returnBook(@PathVariable Long id) {
        return loanRepository.findById(id).map(existing -> {
            existing.setReturnDate(LocalDate.now());
            Book book = existing.getBook();
            if (book != null) {
                book.setAvailable(true);
                bookRepository.save(book);
            }
            return ResponseEntity.ok(loanRepository.save(existing));
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }
}
