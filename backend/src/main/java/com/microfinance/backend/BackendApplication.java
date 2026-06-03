package com.microfinance.backend;

import com.microfinance.backend.entity.Address;
import com.microfinance.backend.entity.Client;
import com.microfinance.backend.entity.Collection;
import com.microfinance.backend.entity.Route;
import com.microfinance.backend.entity.User;
import com.microfinance.backend.repository.ClientRepository;
import com.microfinance.backend.repository.CollectionRepository;
import com.microfinance.backend.repository.RouteRepository;
import com.microfinance.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    @Bean
    public CommandLineRunner demoSeeder(
            UserRepository userRepository,
            RouteRepository routeRepository,
            ClientRepository clientRepository,
            CollectionRepository collectionRepository) {
        return args -> {
            System.out.println("🌱 Initializing Microfinance Database Seeder...");

            // 1. Seed Pre-verified Demo Users
            if (userRepository.count() == 0) {
                userRepository.save(new User("admin", "password123", "admin@finfinance.com", "9876543210", "Faculty", true));
                userRepository.save(new User("student", "password123", "student@finfinance.com", "9876543210", "Student", true));
                System.out.println("✓ Seeded default verified accounts (admin/password123 & student/password123)");
            }

            // 2. Seed Geographical Routes
            if (routeRepository.count() == 0) {
                routeRepository.save(new Route("R1", "Koyambedu", 4));
                routeRepository.save(new Route("R2", "Thiruvottiyur", 3));
                routeRepository.save(new Route("R3", "Kaladipet", 3));
                System.out.println("✓ Seeded geographical routes (R1, R2, R3)");
            }

            // 3. Seed Client Borrowers Profiles
            if (clientRepository.count() == 0) {
                Address koyambeduAddr = new Address("12", "Market Road", "Block A", "Chennai", "Chennai", "Tamil Nadu", "600107", "Near Bus Stand");
                Address annaNagarAddr = new Address("201", "Green Meadows Apartment", "Anna Nagar", "Chennai", "Chennai", "Tamil Nadu", "600040", "Near Tower Park");
                Address theradiAddr = new Address("23", "Theradi Street", "Thiruvottiyur", "Chennai", "Chennai", "Tamil Nadu", "600019", "Near Theradi Metro");
                Address kaladipetAddr = new Address("78", "MTH Road", "Kaladipet", "Chennai", "Chennai", "Tamil Nadu", "600019", "Near Police Station");

                // Client 1 (Ramesh)
                Client c1 = new Client();
                c1.setId("C001");
                c1.setRouteId("R1");
                c1.setRouteName("Koyambedu");
                c1.setName("Ramesh Kumar");
                c1.setContact("9876543210");
                c1.setEmail("ramesh@gmail.com");
                c1.setBusinessName("Koyambedu Fruit Stall");
                c1.setBusinessAddress(koyambeduAddr);
                c1.setResidenceAddress(koyambeduAddr);
                c1.setSameAddress(true);
                c1.setLoanAmount(100000);
                c1.setBalance(85000);
                c1.setPaymentCycle("Daily");
                c1.setNoOfDays(100);
                c1.setStartDate("2026-04-01");
                c1.setEndDate("2026-07-10");
                c1.setIssueDate("2026-03-28");
                c1.setStatus("Green");
                c1.setPhoto("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150");
                c1.setIdProof("id_proof_ramesh.pdf");
                c1.setAddressProof("address_proof_ramesh.pdf");
                clientRepository.save(c1);

                // Client 2 (Anjali)
                Client c2 = new Client();
                c2.setId("C002");
                c2.setRouteId("R1");
                c2.setRouteName("Koyambedu");
                c2.setName("Anjali Sharma");
                c2.setContact("9123456789");
                c2.setEmail("anjali@gmail.com");
                c2.setBusinessName("Anjali Fancy Store");
                c2.setBusinessAddress(new Address("45", "Bazaar Street", "Phase II", "Chennai", "Chennai", "Tamil Nadu", "600107", "Opposite Temple"));
                c2.setResidenceAddress(annaNagarAddr);
                c2.setSameAddress(false);
                c2.setLoanAmount(50000);
                c2.setBalance(12000);
                c2.setPaymentCycle("Daily");
                c2.setNoOfDays(50);
                c2.setStartDate("2026-04-10");
                c2.setEndDate("2026-05-30");
                c2.setIssueDate("2026-04-08");
                c2.setStatus("Green");
                c2.setPhoto("https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150");
                c2.setIdProof("id_proof_anjali.pdf");
                c2.setAddressProof("address_proof_anjali.pdf");
                clientRepository.save(c2);

                // Client 3 (Velu)
                Client c3 = new Client();
                c3.setId("C003");
                c3.setRouteId("R1");
                c3.setRouteName("Koyambedu");
                c3.setName("Velu M");
                c3.setContact("9944332211");
                c3.setEmail("velum@gmail.com");
                c3.setBusinessName("Velu Tea & Snacks");
                c3.setBusinessAddress(new Address("8B", "High Road", "Nerkundram", "Chennai", "Chennai", "Tamil Nadu", "600107", "Pillayar Kovil"));
                c3.setResidenceAddress(new Address("8B", "High Road", "Nerkundram", "Chennai", "Chennai", "Tamil Nadu", "600107", "Pillayar Kovil"));
                c3.setSameAddress(true);
                c3.setLoanAmount(30000);
                c3.setBalance(28000);
                c3.setPaymentCycle("Daily");
                c3.setNoOfDays(60);
                c3.setStartDate("2026-05-01");
                c3.setEndDate("2026-06-30");
                c3.setIssueDate("2026-04-28");
                c3.setStatus("Red");
                c3.setPhoto("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150");
                c3.setIdProof("id_proof_velu.pdf");
                c3.setAddressProof("address_proof_velu.pdf");
                clientRepository.save(c3);

                // Client 4 (Priya)
                Client c4 = new Client();
                c4.setId("C004");
                c4.setRouteId("R1");
                c4.setRouteName("Koyambedu");
                c4.setName("Priya S");
                c4.setContact("8877665544");
                c4.setEmail("priyas@gmail.com");
                c4.setBusinessName("Priya Tailoring");
                Address priyaAddr = new Address("14", "Station Road", "Koyambedu", "Chennai", "Chennai", "Tamil Nadu", "600107", "Near Metro Station");
                c4.setBusinessAddress(priyaAddr);
                c4.setResidenceAddress(priyaAddr);
                c4.setSameAddress(true);
                c4.setLoanAmount(60000);
                c4.setBalance(60000);
                c4.setPaymentCycle("Monthly");
                c4.setNoOfDays(120);
                c4.setStartDate("2026-05-15");
                c4.setEndDate("2026-09-12");
                c4.setIssueDate("2026-05-12");
                c4.setStatus("Red");
                c4.setPhoto("https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150");
                c4.setIdProof("id_proof_priya.pdf");
                c4.setAddressProof("address_proof_priya.pdf");
                clientRepository.save(c4);

                // Client 5 (Karthik)
                Client c5 = new Client();
                c5.setId("C005");
                c5.setRouteId("R2");
                c5.setRouteName("Thiruvottiyur");
                c5.setName("Karthik Raja");
                c5.setContact("7766554433");
                c5.setEmail("karthik@gmail.com");
                c5.setBusinessName("Raja Mobile Service");
                c5.setBusinessAddress(theradiAddr);
                c5.setResidenceAddress(theradiAddr);
                c5.setSameAddress(true);
                c5.setLoanAmount(80000);
                c5.setBalance(40000);
                c5.setPaymentCycle("Daily");
                c5.setNoOfDays(80);
                c5.setStartDate("2026-03-10");
                c5.setEndDate("2026-05-29");
                c5.setIssueDate("2026-03-08");
                c5.setStatus("Green");
                c5.setPhoto("https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150");
                c5.setIdProof("id_proof_karthik.pdf");
                c5.setAddressProof("address_proof_karthik.pdf");
                clientRepository.save(c5);

                // Client 8 (Dinesh)
                Client c8 = new Client();
                c8.setId("C008");
                c8.setRouteId("R3");
                c8.setRouteName("Kaladipet");
                c8.setName("Dinesh Kumar");
                c8.setContact("7788990011");
                c8.setEmail("dinesh@gmail.com");
                c8.setBusinessName("Dinesh Electricals");
                c8.setBusinessAddress(kaladipetAddr);
                c8.setResidenceAddress(kaladipetAddr);
                c8.setSameAddress(true);
                c8.setLoanAmount(120000);
                c8.setBalance(110000);
                c8.setPaymentCycle("Daily");
                c8.setNoOfDays(120);
                c8.setStartDate("2026-04-20");
                c8.setEndDate("2026-08-18");
                c8.setIssueDate("2026-04-18");
                c8.setStatus("Red");
                c8.setPhoto("https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150");
                c8.setIdProof("id_proof_dinesh.pdf");
                c8.setAddressProof("address_proof_dinesh.pdf");
                clientRepository.save(c8);

                System.out.println("✓ Seeded borrower client list profiles (C001, C002, C003, C004, C005, C008)");
            }

            // 4. Seed Transaction Repayments
            if (collectionRepository.count() == 0) {
                Collection col1 = new Collection();
                col1.setClientId("C001");
                col1.setClientName("Ramesh Kumar");
                col1.setRouteId("R1");
                col1.setRouteName("Koyambedu");
                col1.setBalanceBefore(86000);
                col1.setAmount(1000);
                col1.setBalanceAfter(85000);
                col1.setPaymentType("Regular");
                col1.setNoOfDays(1);
                col1.setDate("2026-05-24");
                collectionRepository.save(col1);

                Collection col2 = new Collection();
                col2.setClientId("C002");
                col2.setClientName("Anjali Sharma");
                col2.setRouteId("R1");
                col2.setRouteName("Koyambedu");
                col2.setBalanceBefore(13000);
                col2.setAmount(1000);
                col2.setBalanceAfter(12000);
                col2.setPaymentType("Regular");
                col2.setNoOfDays(1);
                col2.setDate("2026-05-24");
                collectionRepository.save(col2);

                System.out.println("✓ Seeded daybook ledger collections");
            }

            System.out.println("🌟 Microfinance Database Seeding completed successfully!");
        };
    }
}
