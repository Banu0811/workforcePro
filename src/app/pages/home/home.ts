import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  services = [
    {
      number: '01',
      icon: '⌁',
      title: 'Structured Cabling',
      description:
        'Professional Cat6 and Cat6A cabling solutions for reliable, organised network connectivity.',
    },
    {
      number: '02',
      icon: '◎',
      title: 'Fibre Optics',
      description:
        'Fibre optic installation and splicing for high-speed, dependable data transmission.',
    },
    {
      number: '03',
      icon: '◉',
      title: 'CCTV Installation',
      description: 'Security camera installation for residential and commercial environments.',
    },
    {
      number: '04',
      icon: '⌘',
      title: 'Network Infrastructure',
      description: 'Network infrastructure solutions designed around your business requirements.',
    },
    {
      number: '05',
      icon: '◌',
      title: 'Wi-Fi Installation',
      description: 'Wireless access point installation to improve connectivity and coverage.',
    },
    {
      number: '06',
      icon: '⌗',
      title: 'Network Testing',
      description: 'Network testing and certification to help verify installation performance.',
    },
    {
      number: '07',
      icon: '▣',
      title: 'Equipment Hire',
      description: 'Equipment hire solutions to support network installation projects.',
    },
  ];

  strengths = [
    {
      number: '01',
      title: 'Professional Installation',
      description: 'Structured installation services focused on quality and reliable connectivity.',
    },
    {
      number: '02',
      title: 'Complete Solutions',
      description: 'From cabling and fibre to CCTV and wireless infrastructure.',
    },
    {
      number: '03',
      title: 'Residential & Commercial',
      description: 'Solutions for a range of residential and business environments.',
    },
  ];
}
