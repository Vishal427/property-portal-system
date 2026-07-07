package com.example.marketservice.model;

public class EstimateResponse {
    private double predicted_price;

    public EstimateResponse() {
    }

    public EstimateResponse(double predicted_price) {
        this.predicted_price = predicted_price;
    }

    public double getPredicted_price() {
        return predicted_price;
    }

    public void setPredicted_price(double predicted_price) {
        this.predicted_price = predicted_price;
    }
}
