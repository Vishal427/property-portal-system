package com.example.marketservice.service;

import com.example.marketservice.model.EstimateRequest;
import com.example.marketservice.model.EstimateResponse;
import com.example.marketservice.model.HousingListing;
import com.example.marketservice.model.StatsResponse;
import com.opencsv.CSVReader;
import com.opencsv.CSVWriter;
import com.opencsv.exceptions.CsvValidationException;
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import jakarta.annotation.PostConstruct;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.StringWriter;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class MarketService {

    private final WebClient webClient;
    private final List<HousingListing> listings = new ArrayList<>();

    public MarketService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.build();
    }

    @PostConstruct
    public void loadData() throws Exception {

        System.out.println("===== DEBUG START =====");

        var resource = getClass().getResource("/housing.csv");
        System.out.println("Resource URL: " + resource);

        var input = getClass().getResourceAsStream("/housing.csv");
        System.out.println("InputStream: " + input);

        if (input == null) {
            throw new RuntimeException("housing.csv NOT FOUND in classpath");
        }

          listings.clear(); 

        try (CSVReader reader = new CSVReader(
                new InputStreamReader(input, StandardCharsets.UTF_8))) {

            String[] headers = reader.readNext();
            if (headers == null) {
                return;
            }

            String[] line;
            while ((line = reader.readNext()) != null) {
                HousingListing listing = new HousingListing();

                listing.setId(line[0]);

                // These columns don't exist in your CSV
                listing.setAddress("");
                listing.setLocation("");

                listing.setSquare_footage(Double.parseDouble(line[1]));
                listing.setBedrooms(Integer.parseInt(line[2]));
                listing.setBathrooms(Double.parseDouble(line[3]));
                listing.setYear_built(Integer.parseInt(line[4]));
                listing.setLot_size(Double.parseDouble(line[5]));
                listing.setDistance_to_city_center(Double.parseDouble(line[6]));
                listing.setSchool_rating(Double.parseDouble(line[7]));
                listing.setPrice(Double.parseDouble(line[8]));

                listings.add(listing);
                
            }
        }
    }

    @Cacheable("marketStats")
    public StatsResponse getStats() {
        StatsResponse stats = new StatsResponse();
        stats.setAveragePrice(listings.stream().mapToDouble(HousingListing::getPrice).average().orElse(0));
        stats.setAveragePricePerSqft(
                listings.stream().mapToDouble(l -> l.getPrice() / l.getSquare_footage()).average().orElse(0));
        stats.setCountByBedrooms(
                listings.stream().collect(Collectors.groupingBy(HousingListing::getBedrooms, Collectors.counting())));
        stats.setPriceDistribution(computePriceDistribution());
        return stats;
    }

    @Cacheable("marketFilter")
    public List<HousingListing> filterListings(Double minPrice, Double maxPrice, Integer bedrooms, String location) {
        return listings.stream()
                .filter(listing -> minPrice == null || listing.getPrice() >= minPrice)
                .filter(listing -> maxPrice == null || listing.getPrice() <= maxPrice)
                .filter(listing -> bedrooms == null || listing.getBedrooms() == bedrooms)
                .filter(listing -> location == null || listing.getLocation().equalsIgnoreCase(location))
                .collect(Collectors.toList());
    }

    public EstimateResponse predictWhatIf(EstimateRequest request) {
        try {
            Map<String, Object> body = new HashMap<>();
            body.put("houses", Collections.singletonList(request));

            return webClient.post()
                    .uri("/predict")
                    .bodyValue(body)
                    .retrieve()
                    .bodyToMono(EstimateResponseWrapper.class)
                    .blockOptional()
                    .map(wrapper -> new EstimateResponse(wrapper.getPredictions().get(0)))
                    .orElseThrow(() -> new RuntimeException("Empty response from model API"));
        } catch (WebClientResponseException ex) {
            throw new RuntimeException("Model service error: " + ex.getResponseBodyAsString(), ex);
        }
    }

    public byte[] exportData(String format) {
        List<HousingListing> filtered = filterListings(null, null, null, null);
        if ("pdf".equalsIgnoreCase(format)) {
            return exportPdf(filtered);
        }
        return exportCsv(filtered);
    }

    private byte[] exportCsv(List<HousingListing> filtered) {
        try (StringWriter writer = new StringWriter(); CSVWriter csvWriter = new CSVWriter(writer)) {
            csvWriter.writeNext(new String[] { "id", "address", "location", "price", "square_footage", "bedrooms",
                    "bathrooms", "year_built", "lot_size", "distance_to_city_center", "school_rating" });
            for (HousingListing listing : filtered) {
                csvWriter.writeNext(new String[] {
                        listing.getId(),
                        listing.getAddress(),
                        listing.getLocation(),
                        String.valueOf(listing.getPrice()),
                        String.valueOf(listing.getSquare_footage()),
                        String.valueOf(listing.getBedrooms()),
                        String.valueOf(listing.getBathrooms()),
                        String.valueOf(listing.getYear_built()),
                        String.valueOf(listing.getLot_size()),
                        String.valueOf(listing.getDistance_to_city_center()),
                        String.valueOf(listing.getSchool_rating()),
                });
            }
            return writer.toString().getBytes(StandardCharsets.UTF_8);
        } catch (IOException e) {
            throw new RuntimeException("Failed to export CSV", e);
        }
    }

    private byte[] exportPdf(List<HousingListing> filtered) {
        try (ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            Document document = new Document();
            PdfWriter.getInstance(document, outputStream);
            document.open();
            document.add(new Paragraph("Market Listings"));
            filtered.forEach(listing -> {
                try {
                    document.add(new Paragraph(String.format("%s | %s | $%.2f", listing.getId(), listing.getAddress(),
                            listing.getPrice())));
                } catch (DocumentException e) {
                    throw new RuntimeException(e);
                }
            });
            document.close();
            return outputStream.toByteArray();
        } catch (IOException | DocumentException e) {
            throw new RuntimeException("Failed to export PDF", e);
        }
    }

    private Map<String, Long> computePriceDistribution() {
        double[] boundaries = { 100000, 200000, 300000, 400000, 500000 };
        Map<String, Long> dist = new HashMap<>();
        for (double boundary : boundaries) {
            dist.put(String.format("<= $%.0f", boundary), 0L);
        }
        dist.put("> $500000", 0L);

        listings.forEach(listing -> {
            double price = listing.getPrice();
            String bucket = "> $500000";
            for (double boundary : boundaries) {
                if (price <= boundary) {
                    bucket = String.format("<= $%.0f", boundary);
                    break;
                }
            }
            dist.compute(bucket, (k, v) -> (v == null ? 0L : v) + 1);
        });
        return dist;
    }

    private static class EstimateResponseWrapper {
        private List<Double> predictions;

        public List<Double> getPredictions() {
            return predictions;
        }

        public void setPredictions(List<Double> predictions) {
            this.predictions = predictions;
        }
    }
}
