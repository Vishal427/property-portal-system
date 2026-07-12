package com.example.marketservice.controller;

import com.example.marketservice.model.EstimateRequest;
import com.example.marketservice.model.EstimateResponse;
import com.example.marketservice.model.FilterRequest;
import com.example.marketservice.model.HousingListing;
import com.example.marketservice.model.StatsResponse;
import com.example.marketservice.service.MarketService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/market")
@CrossOrigin(origins = "http://localhost:3000")
@Validated
public class MarketController {

    private final MarketService marketService;

    public MarketController(MarketService marketService) {
        this.marketService = marketService;
    }

    @GetMapping("/stats")
    public StatsResponse getStats() {
        return marketService.getStats();
    }

    @GetMapping("/filter")
    public List<HousingListing> filterListings(
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) Integer bedrooms,
            @RequestParam(required = false) String location
    ) {
        return marketService.filterListings(minPrice, maxPrice, bedrooms, location);
    }

    @PostMapping("/whatif")
    public EstimateResponse whatIf(@Valid @RequestBody EstimateRequest request) {
        return marketService.predictWhatIf(request);
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> exportData(@RequestParam(defaultValue = "csv") String format) {
        byte[] body = marketService.exportData(format);
        String contentType = "text/csv";
        String fileName = "market-data.csv";

        if ("pdf".equalsIgnoreCase(format)) {
            contentType = "application/pdf";
            fileName = "market-data.pdf";
        }

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + fileName + "\"")
                .contentType(MediaType.parseMediaType(contentType))
                .body(body);
    }
}
