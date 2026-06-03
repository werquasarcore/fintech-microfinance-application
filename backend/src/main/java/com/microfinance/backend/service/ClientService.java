package com.microfinance.backend.service;

import com.microfinance.backend.entity.Client;
import com.microfinance.backend.repository.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ClientService {

    @Autowired
    private ClientRepository clientRepository;

    @Value("${file.upload-dir}")
    private String uploadBaseDir;

    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    public Optional<Client> getClientById(Long id) {
        return clientRepository.findById(id);
    }

    public Client createClient(Client client, MultipartFile photo, MultipartFile idProof, MultipartFile addressProof) throws IOException {
        if (clientRepository.existsByClientId(client.getClientId())) {
            throw new RuntimeException("Client ID " + client.getClientId() + " already exists");
        }

        // Save client first to confirm ID exists or generate it
        Client savedClient = clientRepository.save(client);

        // Upload files
        String clientDir = uploadBaseDir + "/clients/" + savedClient.getClientId();
        Path uploadPath = Paths.get(clientDir);
        
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        if (photo != null && !photo.isEmpty()) {
            Path photoTarget = uploadPath.resolve("photo_" + photo.getOriginalFilename());
            Files.copy(photo.getInputStream(), photoTarget, StandardCopyOption.REPLACE_EXISTING);
            savedClient.setPhotoPath(photoTarget.toString());
        }

        if (idProof != null && !idProof.isEmpty()) {
            Path idTarget = uploadPath.resolve("id_" + idProof.getOriginalFilename());
            Files.copy(idProof.getInputStream(), idTarget, StandardCopyOption.REPLACE_EXISTING);
            savedClient.setKycIdProofPath(idTarget.toString());
        }

        if (addressProof != null && !addressProof.isEmpty()) {
            Path addrTarget = uploadPath.resolve("addr_" + addressProof.getOriginalFilename());
            Files.copy(addressProof.getInputStream(), addrTarget, StandardCopyOption.REPLACE_EXISTING);
            savedClient.setKycAddressProofPath(addrTarget.toString());
        }

        return clientRepository.save(savedClient);
    }

    public Client updateClient(Long id, Client updated) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found with id " + id));

        client.setClientName(updated.getClientName());
        client.setContactNo(updated.getContactNo());
        client.setEmail(updated.getEmail());
        client.setBusinessName(updated.getBusinessName());
        
        // Update Business Address
        client.setBizDoorNo(updated.getBizDoorNo());
        client.setBizAddressLine1(updated.getBizAddressLine1());
        client.setBizAddressLine2(updated.getBizAddressLine2());
        client.setBizTown(updated.getBizTown());
        client.setBizDistrict(updated.getBizDistrict());
        client.setBizState(updated.getBizState());
        client.setBizPincode(updated.getBizPincode());
        client.setBizLandmark(updated.getBizLandmark());

        // Update Residence Address
        client.setResSameAsBiz(updated.isResSameAsBiz());
        client.setResDoorNo(updated.getResDoorNo());
        client.setResAddressLine1(updated.getResAddressLine1());
        client.setResAddressLine2(updated.getResAddressLine2());
        client.setResTown(updated.getResTown());
        client.setResDistrict(updated.getResDistrict());
        client.setResState(updated.getResState());
        client.setResPincode(updated.getResPincode());
        client.setResLandmark(updated.getResLandmark());

        return clientRepository.save(client);
    }

    public void deleteClient(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found with id " + id));

        // Delete client files locally
        String clientDir = uploadBaseDir + "/clients/" + client.getClientId();
        Path uploadPath = Paths.get(clientDir);
        if (Files.exists(uploadPath)) {
            try {
                Files.walk(uploadPath)
                     .map(Path::toFile)
                     .forEach(File::delete);
            } catch (IOException e) {
                System.err.println("Failed to delete client files: " + e.getMessage());
            }
        }

        clientRepository.deleteById(id);
    }

    public byte[] getKycFile(Long id, String type) throws IOException {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found with id " + id));

        String filePath = null;
        if ("photo".equalsIgnoreCase(type)) {
            filePath = client.getPhotoPath();
        } else if ("id".equalsIgnoreCase(type)) {
            filePath = client.getKycIdProofPath();
        } else if ("address".equalsIgnoreCase(type)) {
            filePath = client.getKycAddressProofPath();
        }

        if (filePath == null) {
            throw new RuntimeException("KYC document file of type " + type + " not uploaded.");
        }

        Path path = Paths.get(filePath);
        if (!Files.exists(path)) {
            throw new RuntimeException("File not found on server disk.");
        }

        return Files.readAllBytes(path);
    }

    public String getKycMimeType(Long id, String type) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found with id " + id));

        String filePath = null;
        if ("photo".equalsIgnoreCase(type)) {
            filePath = client.getPhotoPath();
        } else if ("id".equalsIgnoreCase(type)) {
            filePath = client.getKycIdProofPath();
        } else if ("address".equalsIgnoreCase(type)) {
            filePath = client.getKycAddressProofPath();
        }

        if (filePath == null) return "application/octet-stream";

        try {
            Path path = Paths.get(filePath);
            String mime = Files.probeContentType(path);
            return mime != null ? mime : "application/octet-stream";
        } catch (IOException e) {
            return "application/octet-stream";
        }
    }
}
