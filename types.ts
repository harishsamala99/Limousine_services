// Fix: Import React to resolve "Cannot find namespace 'React'" error.
import React from 'react';

export interface FleetVehicle {
  name: string;
  description: string;
  imageUrl: string;
  capacity: string;
}

export interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
}
