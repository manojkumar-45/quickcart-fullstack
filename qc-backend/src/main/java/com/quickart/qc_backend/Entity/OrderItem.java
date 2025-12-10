package com.quickart.qc_backend.Entity;

import jakarta.persistence.*;

@Entity
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private int qty;
    private double price;
    private double total;

    @ManyToOne
    @JoinColumn(name = "order_id")
    private Order order;

    public OrderItem() {}

    // GETTERS
    public Long getId() { return id; }
    public String getName() { return name; }
    public int getQty() { return qty; }
    public double getPrice() { return price; }
    public double getTotal() { return total; }
    public Order getOrder() { return order; }

    // SETTERS
    public void setName(String name) { this.name = name; }
    public void setQty(int qty) { this.qty = qty; }
    public void setPrice(double price) { this.price = price; }
    public void setTotal(double total) { this.total = total; }
    public void setOrder(Order order) { this.order = order; }
}
