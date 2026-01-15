package com.ecommerce.orderservice.client;

import com.ecommerce.orderservice.dto.ProductResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class ProductClient {

    private final RestTemplate restTemplate = new RestTemplate();

    private static final String PRODUCT_SERVICE_URL = "http://3.109.209.117:8081/products/";

    public ProductResponse getProduct(Long productId) {
        return restTemplate.getForObject(
                PRODUCT_SERVICE_URL + productId,
                ProductResponse.class);
    }

    public void reduceStock(Long productId, int quantity) {
        restTemplate.put(
                PRODUCT_SERVICE_URL + productId + "/reduce?quantity=" + quantity,
                null);
    }
}
