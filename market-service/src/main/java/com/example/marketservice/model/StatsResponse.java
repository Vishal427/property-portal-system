package com.example.marketservice.model;

import java.util.List;
import java.util.Map;

public class StatsResponse {
    private double averagePrice;
    private double averagePricePerSqft;
    private Map<Integer, Long> countByBedrooms;
    private Map<String, Long> priceDistribution;

    public StatsResponse() {
    }

    public double getAveragePrice() {
        return averagePrice;
    }

    public void setAveragePrice(double averagePrice) {
        this.averagePrice = averagePrice;
    }

    public double getAveragePricePerSqft() {
        return averagePricePerSqft;
    }

    public void setAveragePricePerSqft(double averagePricePerSqft) {
        this.averagePricePerSqft = averagePricePerSqft;
    }

    public Map<Integer, Long> getCountByBedrooms() {
        return countByBedrooms;
    }

    public void setCountByBedrooms(Map<Integer, Long> countByBedrooms) {
        this.countByBedrooms = countByBedrooms;
    }

    public Map<String, Long> getPriceDistribution() {
        return priceDistribution;
    }

    public void setPriceDistribution(Map<String, Long> priceDistribution) {
        this.priceDistribution = priceDistribution;
    }
}
