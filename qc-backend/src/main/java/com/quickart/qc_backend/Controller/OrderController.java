package com.quickart.qc_backend.Controller;

import com.quickart.qc_backend.Entity.Order;
import com.quickart.qc_backend.Service.OrderService;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @PostMapping
    public String placeOrder(@RequestBody Order order) {
        service.saveOrder(order);
        return "Order Saved Successfully";
    }
}