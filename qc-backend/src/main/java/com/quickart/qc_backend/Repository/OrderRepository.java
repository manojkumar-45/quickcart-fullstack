package com.quickart.qc_backend.Repository;

import com.quickart.qc_backend.Entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
}
