import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  services = [
    {
      number: '01',
      title: 'Structured Data Cabling',
      image: 'assets/images/services/structured-cabling.jpg',
      alt: 'Structured data cabling installation',
      description:
        'Reliable structured cabling solutions for modern workplaces and connected environments.',
      details: [
        'Cat6 and Cat6A installation',
        'Data outlet and patch panel installation',
        'Cable organisation and management',
        'Commercial network cabling',
      ],
    },
    {
      number: '02',
      title: 'Fibre Optic Installation',
      image: 'assets/images/services/fibre-optics.jpg',
      alt: 'Fibre optic cable installation',
      description:
        'High-performance fibre optic infrastructure for fast and dependable data connectivity.',
      details: [
        'Fibre optic cable installation',
        'Fibre splicing and termination',
        'Fibre infrastructure deployment',
        'Connectivity testing',
      ],
    },
    {
      number: '03',
      title: 'CCTV Installation',
      image: 'assets/images/services/cctv-installation.jpg',
      alt: 'Commercial CCTV security camera installation',
      description:
        'Security camera installation solutions for residential and commercial properties.',
      details: [
        'Indoor and outdoor CCTV installation',
        'Camera positioning and setup',
        'Commercial security installations',
        'System connectivity and configuration',
      ],
    },
    {
      number: '04',
      title: 'Network Infrastructure',
      image: 'assets/images/services/network-infrastructure.jpg',
      alt: 'Network infrastructure and server equipment',
      description:
        'Network infrastructure installations designed to support business connectivity requirements.',
      details: [
        'Network equipment installation',
        'Infrastructure cabling',
        'Network rack installation',
        'Network connectivity solutions',
      ],
    },
    {
      number: '05',
      title: 'Wi-Fi & Access Points',
      image: 'assets/images/services/wifi-installation.jpg',
      alt: 'Wireless access point installation',
      description:
        'Wireless network installation to provide dependable connectivity across your premises.',
      details: [
        'Wireless access point installation',
        'Wi-Fi coverage planning',
        'Access point configuration',
        'Business wireless connectivity',
      ],
    },
    {
      number: '06',
      title: 'Network Testing & Certification',
      image: 'assets/images/services/network-testing.jpg',
      alt: 'Network cable testing and certification',
      description:
        'Network testing services to assess cabling performance and installation quality.',
      details: [
        'Structured cabling testing',
        'Network cable certification',
        'Connectivity verification',
        'Test results and reporting',
      ],
    },
    {
      number: '07',
      title: 'Equipment Hire',
      image: 'assets/images/services/equipment-hire.jpg',
      alt: 'Professional network installation equipment',
      description: 'Equipment hire to support network installation and infrastructure projects.',
      details: [
        'Installation equipment hire',
        'Project-related equipment',
        'Flexible hire requirements',
        'Equipment availability enquiries',
      ],
    },
  ];
}
