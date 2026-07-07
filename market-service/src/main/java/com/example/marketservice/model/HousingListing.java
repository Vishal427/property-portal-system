package com.example.marketservice.model;

public class HousingListing {
    private String id;
    private String address;
    private String location;
    private double price;
    private double square_footage;
    private int bedrooms;
    private double bathrooms;
    private int year_built;
    private double lot_size;
    private double distance_to_city_center;
    private double school_rating;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }
    public double getSquare_footage() { return square_footage; }
    public void setSquare_footage(double square_footage) { this.square_footage = square_footage; }
    public int getBedrooms() { return bedrooms; }
    public void setBedrooms(int bedrooms) { this.bedrooms = bedrooms; }
    public double getBathrooms() { return bathrooms; }
    public void setBathrooms(double bathrooms) { this.bathrooms = bathrooms; }
    public int getYear_built() { return year_built; }
    public void setYear_built(int year_built) { this.year_built = year_built; }
    public double getLot_size() { return lot_size; }
    public void setLot_size(double lot_size) { this.lot_size = lot_size; }
    public double getDistance_to_city_center() { return distance_to_city_center; }
    public void setDistance_to_city_center(double distance_to_city_center) { this.distance_to_city_center = distance_to_city_center; }
    public double getSchool_rating() { return school_rating; }
    public void setSchool_rating(double school_rating) { this.school_rating = school_rating; }
}
