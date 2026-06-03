package com.microfinance.backend.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.microfinance.backend.entity.Client;
import com.microfinance.backend.service.ClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/clients")
@CrossOrigin(origins = "*")
public class ClientController {

    @Autowired
    private ClientService clientService;

    @GetMapping
    public List<Client> getAllClients() {
        return clientService.getAllClients();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Client> getClientById(@PathVariable("id") Long id) {
        return clientService.getClientById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping(consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    public ResponseEntity<?> createClient(
            @RequestPart("client") String clientJson,
            @RequestPart(value = "photo", required = false) MultipartFile photo,
            @RequestPart(value = "idProof", required = false) MultipartFile idProof,
            @RequestPart(value = "addressProof", required = false) MultipartFile addressProof) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            Client client = mapper.readValue(clientJson, Client.class);
            Client saved = clientService.createClient(client, photo, idProof, addressProof);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateClient(@PathVariable("id") Long id, @RequestBody Client client) {
        try {
            Client updated = clientService.updateClient(id, client);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteClient(@PathVariable("id") Long id) {
        try {
            clientService.deleteClient(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{id}/kyc/{type}")
    public ResponseEntity<byte[]> streamKyc(@PathVariable("id") Long id, @PathVariable("type") String type) {
        try {
            byte[] bytes = clientService.getKycFile(id, type);
            String mime = clientService.getKycMimeType(id, type);
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(mime))
                    .body(bytes);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}
