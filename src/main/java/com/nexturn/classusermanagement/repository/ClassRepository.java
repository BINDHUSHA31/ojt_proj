package com.nexturn.classusermanagement.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nexturn.classusermanagement.entity.Classes;

@Repository
public interface ClassRepository extends JpaRepository<Classes, Long> { 
	
	boolean existsByName(String name);

	Optional<Classes> findByName(String name);
	
}
