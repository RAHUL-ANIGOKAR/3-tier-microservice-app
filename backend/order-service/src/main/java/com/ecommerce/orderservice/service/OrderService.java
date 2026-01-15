package com.ecommerce.orderservice.service;

import com.ecommerce.orderservice.client.ProductClient;
import com.ecommerce.orderservice.dto.OrderRequest;
import com.ecommerce.orderservice.dto.ProductResponse;
import com.ecommerce.orderservice.entity.Order;
import com.ecommerce.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductClient productClient;

    public Order placeOrder(OrderRequest request) {

        // 1. Fetch product details
        ProductResponse product = productClient.getProduct(request.getProductId());

        if (product.getStock() < request.getQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        // 2. Reduce stock
        productClient.reduceStock(
                request.getProductId(),
                request.getQuantity());

        // 3. Save order
        Order order = Order.builder()
                .productId(product.getId())
                .quantity(request.getQuantity())
                .totalPrice(product.getPrice() * request.getQuantity())
                .build();

        return orderRepository.save(order);
    }
}
