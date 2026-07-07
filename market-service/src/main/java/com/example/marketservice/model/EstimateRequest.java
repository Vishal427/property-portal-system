package com.example.marketservice.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class EstimateRequest {

    @NotNull
    @Min(0)
    private Double square_footage;

    @NotNull
    @Min(0)
    private Integer bedrooms;

    @NotNull
    @Min(0)
    private Double bathrooms;

    @NotNull
    @Min(1800)
    private Integer year_built;

    @NotNull
    @Min(0)
    private Double lot_size;

    @NotNull
    @Min(0)
    private Double distance_to_city_center;

    @NotNull
    @Min(0)
    private Double school_rating;

    // getters and setters
    public Double getSquare_footage() { return square_footage; }
    public void setSquare_footage(Double square_footage) { this.square_footage = square_footage; }
    public Integer getBedrooms() { return bedrooms; }
    public void setBedrooms(Integer bedrooms) { this.bedrooms = bedrooms; }
    public Double getBathrooms() { return bathrooms; }
    public void setBathrooms(Double bathrooms) { this.bathrooms = bathrooms; }
    public Integer getYear_built() { return year_built; }
    public void setYear_built(Integer year_built) { this.year_built = year_built; }
    public Double getLot_size() { return lot_size; }
    public void setLot_size(Double lot_size) { this.lot_size = lot_size; }
    public Double getDistance_to_city_center() { return distance_to_city_center; }
    public void setDistance_to_city_center(Double distance_to_city_center) { this.distance_to_city_center = distance_to_city_center; }
    public Double getSchool_rating() { return school_rating; }
    public void setSchool_rating(Double school_rating) { this.school_rating = school_rating; }
}
