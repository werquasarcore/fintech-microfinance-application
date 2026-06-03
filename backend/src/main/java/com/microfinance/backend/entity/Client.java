package com.microfinance.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "clients")
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "client_id", unique = true, nullable = false, length = 20)
    private String clientId;

    @Column(name = "route_id")
    private Long routeId;

    @Column(name = "client_name", nullable = false, length = 100)
    private String clientName;

    @Column(name = "contact_no", nullable = false, length = 10)
    private String contactNo;

    @Column(length = 100)
    private String email;

    @Column(name = "business_name", length = 100)
    private String businessName;

    // Business Address
    @Column(name = "biz_door_no", length = 20)
    private String bizDoorNo;

    @Column(name = "biz_address_line1", length = 200)
    private String bizAddressLine1;

    @Column(name = "biz_address_line2", length = 200)
    private String bizAddressLine2;

    @Column(name = "biz_town", length = 100)
    private String bizTown;

    @Column(name = "biz_district", length = 100)
    private String bizDistrict;

    @Column(name = "biz_state", length = 100)
    private String bizState;

    @Column(name = "biz_pincode", length = 6)
    private String bizPincode;

    @Column(name = "biz_landmark", length = 200)
    private String bizLandmark;

    // Residence Address
    @Column(name = "res_same_as_biz")
    private boolean resSameAsBiz = false;

    @Column(name = "res_door_no", length = 20)
    private String resDoorNo;

    @Column(name = "res_address_line1", length = 200)
    private String resAddressLine1;

    @Column(name = "res_address_line2", length = 200)
    private String resAddressLine2;

    @Column(name = "res_town", length = 100)
    private String resTown;

    @Column(name = "res_district", length = 100)
    private String resDistrict;

    @Column(name = "res_state", length = 100)
    private String resState;

    @Column(name = "res_pincode", length = 6)
    private String resPincode;

    @Column(name = "res_landmark", length = 200)
    private String resLandmark;

    // KYC File Paths
    @Column(name = "photo_path", length = 500)
    private String photoPath;

    @Column(name = "kyc_id_proof_path", length = 500)
    private String kycIdProofPath;

    @Column(name = "kyc_address_proof_path", length = 500)
    private String kycAddressProofPath;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Client() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getClientId() { return clientId; }
    public void setClientId(String clientId) { this.clientId = clientId; }

    public Long getRouteId() { return routeId; }
    public void setRouteId(Long routeId) { this.routeId = routeId; }

    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }

    public String getContactNo() { return contactNo; }
    public void setContactNo(String contactNo) { this.contactNo = contactNo; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getBusinessName() { return businessName; }
    public void setBusinessName(String businessName) { this.businessName = businessName; }

    public String getBizDoorNo() { return bizDoorNo; }
    public void setBizDoorNo(String bizDoorNo) { this.bizDoorNo = bizDoorNo; }

    public String getBizAddressLine1() { return bizAddressLine1; }
    public void setBizAddressLine1(String bizAddressLine1) { this.bizAddressLine1 = bizAddressLine1; }

    public String getBizAddressLine2() { return bizAddressLine2; }
    public void setBizAddressLine2(String bizAddressLine2) { this.bizAddressLine2 = bizAddressLine2; }

    public String getBizTown() { return bizTown; }
    public void setBizTown(String bizTown) { this.bizTown = bizTown; }

    public String getBizDistrict() { return bizDistrict; }
    public void setBizDistrict(String bizDistrict) { this.bizDistrict = bizDistrict; }

    public String getBizState() { return bizState; }
    public void setBizState(String bizState) { this.bizState = bizState; }

    public String getBizPincode() { return bizPincode; }
    public void setBizPincode(String bizPincode) { this.bizPincode = bizPincode; }

    public String getBizLandmark() { return bizLandmark; }
    public void setBizLandmark(String bizLandmark) { this.bizLandmark = bizLandmark; }

    public boolean isResSameAsBiz() { return resSameAsBiz; }
    public void setResSameAsBiz(boolean resSameAsBiz) { this.resSameAsBiz = resSameAsBiz; }

    public String getResDoorNo() { return resDoorNo; }
    public void setResDoorNo(String resDoorNo) { this.resDoorNo = resDoorNo; }

    public String getResAddressLine1() { return resAddressLine1; }
    public void setResAddressLine1(String resAddressLine1) { this.resAddressLine1 = resAddressLine1; }

    public String getResAddressLine2() { return resAddressLine2; }
    public void setResAddressLine2(String resAddressLine2) { this.resAddressLine2 = resAddressLine2; }

    public String getResTown() { return resTown; }
    public void setResTown(String resTown) { this.resTown = resTown; }

    public String getResDistrict() { return resDistrict; }
    public void setResDistrict(String resDistrict) { this.resDistrict = resDistrict; }

    public String getResState() { return resState; }
    public void setResState(String resState) { this.resState = resState; }

    public String getResPincode() { return resPincode; }
    public void setResPincode(String resPincode) { this.resPincode = resPincode; }

    public String getResLandmark() { return resLandmark; }
    public void setResLandmark(String resLandmark) { this.resLandmark = resLandmark; }

    public String getPhotoPath() { return photoPath; }
    public void setPhotoPath(String photoPath) { this.photoPath = photoPath; }

    public String getKycIdProofPath() { return kycIdProofPath; }
    public void setKycIdProofPath(String kycIdProofPath) { this.kycIdProofPath = kycIdProofPath; }

    public String getKycAddressProofPath() { return kycAddressProofPath; }
    public void setKycAddressProofPath(String kycAddressProofPath) { this.kycAddressProofPath = kycAddressProofPath; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
