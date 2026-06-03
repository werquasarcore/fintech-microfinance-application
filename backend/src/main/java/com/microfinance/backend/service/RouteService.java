package com.microfinance.backend.service;

import com.microfinance.backend.entity.Route;
import com.microfinance.backend.entity.Client;
import com.microfinance.backend.repository.RouteRepository;
import com.microfinance.backend.repository.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class RouteService {

    @Autowired
    private RouteRepository routeRepository;

    @Autowired
    private ClientRepository clientRepository;

    public List<Route> getAllRoutes() {
        return routeRepository.findAll();
    }

    public Optional<Route> getRouteById(Long id) {
        return routeRepository.findById(id);
    }

    public Route createRoute(Route route) {
        if (routeRepository.existsByRouteId(route.getRouteId())) {
            throw new RuntimeException("Route ID " + route.getRouteId() + " already exists");
        }
        return routeRepository.save(route);
    }

    public Route updateRoute(Long id, Route updated) {
        Route route = routeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Route not found with id " + id));

        route.setRouteName(updated.getRouteName());
        return routeRepository.save(route);
    }

    public void deleteRoute(Long id) {
        if (!routeRepository.existsById(id)) {
            throw new RuntimeException("Route not found with id " + id);
        }
        routeRepository.deleteById(id);
    }

    public List<Client> getClientsUnderRoute(Long id) {
        return clientRepository.findByRouteId(id);
    }
}
