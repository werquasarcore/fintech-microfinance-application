package com.microfinance.backend.entity;

import jakarta.persistence.Embeddable;

@Embeddable
public class Address {
    private String doorNo;
    private String address1;
    private String address2;
    private String city;
    private String district;
    private String state;
    private String pincode;
    private String landmark;

    public Address() {}

    public Address(String doorNo, String address1, String address2, String city, String district, String state, String pincode, String landmark) {
        this.doorNo = doorNo;
        this.address1 = address1;
        this.address2 = address2;
        this.city = city;
        this.district = district;
        this.state = state;
        this.pincode = pincode;
        this.landmark = landmark;
    }

    // Getters and Setters
    public String getDoorNo() { return doorNo; }
    public void setDoorNo(String doorNo) { this.doorNo = doorNo; }

    public String getAddress1() { return address1; }
    public void setAddress1(String address1) { this.address1 = address1; }

    public String getAddress2() { return address2; }
    public void setAddress2(String address2) { this.address2 = address2; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getPincode() { return pincode; }
    public void setPincode(String pincode) { this.pincode = pincode; }

    public String getLandmark() { return landmark; }
    public void setLandmark(String landmark) { this.landmark = landmark; }
}
