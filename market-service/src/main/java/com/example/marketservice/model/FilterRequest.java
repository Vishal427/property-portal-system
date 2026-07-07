package com.example.marketservice.model;

public class FilterRequest {
    private Double minPrice;
    private Double maxPrice;
    private Integer bedrooms;
    private String location;

    public Double getMinPrice() { return minPrice; }
    public void setMinPrice(Double minPrice) { this.minPrice = minPrice; }
    public Double getMaxPrice() { return maxPrice; }
    public void setMaxPrice(Double maxPrice) { this.maxPrice = maxPrice; }
    public Integer getBedrooms() { return bedrooms; }
    public void setBedrooms(Integer bedrooms) { this.bedrooms = bedrooms; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
}
