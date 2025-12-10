package com.quickart.qc_backend.Service;

import com.quickart.qc_backend.Entity.Order;
import com.quickart.qc_backend.Entity.OrderItem;
import com.quickart.qc_backend.Repository.OrderRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class OrderService {

    private final OrderRepository repo;

    public OrderService(OrderRepository repo) {
        this.repo = repo;
    }

    public Order saveOrder(Order order) {

        // Convert date string to LocalDateTime
        if (order.getOrderedDate() == null) {
            order.setOrderedDate(LocalDateTime.now());
        }

        // Set parent reference for all items
        for (OrderItem item : order.getItems()) {
            item.setOrder(order);
        }

        return repo.save(order);
    }
}
