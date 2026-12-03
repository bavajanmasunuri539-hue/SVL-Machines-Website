import { Tractor, HardHat, Factory, Stethoscope, Package, Printer, Recycle, Truck, Wrench, Settings, Cog, Search, Globe, ClipboardList, Handshake, Lightbulb, Ship, MessageSquare, FileText } from 'lucide-react';
// Drop matching photos in frontend/public/images/<img>.jpg (reuse the old site's images). Missing images fall back to an icon.
export const products = [
  { t: 'Agricultural Machinery', d: 'Tractors, harvesters and farm implements for every scale.', i: Tractor, img: 'agricultural' },
  { t: 'Construction & Mining Equipment', d: 'Excavators, loaders, crushers and heavy earth-moving machines.', i: HardHat, img: 'construction' },
  { t: 'Industrial Machinery', d: 'CNC, lathes, presses and production-line equipment.', i: Factory, img: 'industrial' },
  { t: 'Medical & Cleaning Equipment', d: 'Medical devices and professional cleaning systems.', i: Stethoscope, img: 'medical' },
  { t: 'Food & Packaging Machinery', d: 'Processing, filling, sealing and packaging lines.', i: Package, img: 'food' },
  { t: 'Printing Machinery', d: 'Offset, digital and finishing machines for print shops.', i: Printer, img: 'printing' },
  { t: 'Recycling Machinery', d: 'Shredders, balers and waste-processing plants.', i: Recycle, img: 'recycling' },
  { t: 'Automobile & Commercial Vehicles', d: 'Trucks, buses and commercial vehicles sourced globally.', i: Truck, img: 'vehicles' },
  { t: 'Power Tools', d: 'Professional-grade electric and pneumatic tools.', i: Wrench, img: 'tools' },
  { t: 'Accessories & Attachments', d: 'Buckets, hydraulic breakers and machine attachments.', i: Settings, img: 'accessories' },
  { t: 'Components & Spare Parts', d: 'Genuine and compatible parts to keep machines running.', i: Cog, img: 'parts' },
];
export const services = [
  { t: 'Machinery Sourcing', d: 'We locate the right machine from trusted suppliers worldwide.', i: Search },
  { t: 'Import & Export', d: 'End-to-end documentation and compliance handled for you.', i: Globe },
  { t: 'Equipment Procurement', d: 'Competitive pricing and transparent purchasing.', i: ClipboardList },
  { t: 'Supplier Coordination', d: 'One point of contact across manufacturers and dealers.', i: Handshake },
  { t: 'Machinery Consultation', d: 'Practical advice on specifications, value and suitability.', i: Lightbulb },
  { t: 'Shipping and Delivery Coordination', d: 'Freight, logistics and delivery tracked to your door.', i: Ship },
];
export const steps = [
  { t: 'Tell Us What You Need.', i: MessageSquare }, { t: 'We Source It.', i: Search },
  { t: 'You Get a Quote.', i: FileText }, { t: 'We Arrange Delivery.', i: Ship },
];
export const CONTACT = { phone: '+91 8618548652', email: 'svlmachines2226@gmail.com', place: 'Bengaluru, Karnataka, India' };
