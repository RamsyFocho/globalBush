// // src/data/visaDetailsData.js (You can put this file anywhere, adjust import path)

// const allVisaDetails = [
//   {
//     slug: "document-preparation",
//     country: "General Visa Service", // No specific country for this general service
//     visaName: "Document Preparation Service",
//     processingTime: "Varies per application",
//     visaCharge: "Contact for Quote",
//     requirements: [
//       "Original Passport",
//       "Visa Application Form",
//       "Passport-sized photos",
//       "Financial statements",
//       "Travel Itinerary",
//     ],
//     mainImage: "https://images.unsplash.com/photo-1520696956276-8097d74f26ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHNlYXJjaHwxfHxzZWN1cmUlMjBIYW5kbGluZ3xlbnwwfHx8fDE3MDE1NTQ4ODN8MA&ixlib=rb-4.0.3&q=80&w=1920",
//     headerImage: 'https://images.unsplash.com/photo-1589998059173-0edcd7ba541a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHNlYXJjaHwxfHxkb2N1bWVudCUyMHByZXBhcmF0aW9ufGVufDB8fHx8MTcwMTU1NDg1N3ww&ixlib=rb-4.0.3&q=80&w=1920',
//   },
//   {
//     slug: "fast-processing",
//     country: "Expedited Service",
//     visaName: "Fast Processing Service",
//     processingTime: "1-3 working days (expedited)",
//     visaCharge: "QAR 500/- (expedited fee)",
//     requirements: [
//       "All standard visa requirements",
//       "Proof of urgent travel (e.g., flight tickets)",
//     ],
//     mainImage: "https://images.unsplash.com/photo-1594915632126-ebc60317c2f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHNlYXJjaHwyfHxmYXN0JTIwcHJvY2Vzc2luZ3xlbnwwfHx8fDE3MDE1NTQ4NzB8MA&ixlib=rb-4.0.3&q=80&w=1920",
//     headerImage: 'https://images.unsplash.com/photo-1594915632126-ebc60317c2f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHNlYXJjaHwyfHxmYXN0JTIwcHJvY2Vzc2luZ3xlbnwwfHx8fDE3MDE1NTQ4NzB8MA&ixlib=rb-4.0.3&q=80&w=1920',
//   },
//   {
//     slug: "secure-handling",
//     country: "Secure Services",
//     visaName: "Secure Document Handling",
//     processingTime: "Standard",
//     visaCharge: "Included",
//     requirements: [
//       "All original documents",
//       "Authorization for secure handling",
//     ],
//     mainImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHxlY3BlcnQlMjBjb25zdWx0YXRpb258ZW53MHx8fHwxNzAxNTU0ODk1fDA&ixlib=rb-4.0.3&q=80&w=1920",
//     headerImage: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHxlY3BlcnQlMjBjb25zdWx0YXRpb258ZW53MHx8fHwxNzAxNTU0ODk1fDA&ixlib=rb-4.0.3&q=80&w=1920',
//   },
//   {
//     slug: "expert-consultation",
//     country: "Personalized Advice",
//     visaName: "Expert Visa Consultation",
//     processingTime: "N/A",
//     visaCharge: "QAR 100/- (per session)",
//     requirements: [
//       "Any relevant documents for review",
//       "Specific questions or concerns",
//     ],
//     mainImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHxlY3BlcnQlMjBjb25zdWx0YXRpb258ZW53MHx8fHwxNzAxNTU0ODk1fDA&ixlib=rb-4.0.3&q=80&w=1920",
//     headerImage: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHxlY3BlcnQlMjBjb25zdWx0YXRpb258ZW53MHx8fHwxNzAxNTU0ODk1fDA&ixlib=rb-4.0.3&q=80&w=1920',
//   },
//   // Example for a country visa (like Azerbaijan)
//   {
//     slug: "azerbaijan-visa", // This would be the slug for Azerbaijan if you had it in your main services page
//     country: "Azerbaijan",
//     visaName: "Azerbaijan E-Visa",
//     processingTime: "2-5 working days",
//     visaCharge: "QAR 200/-",
//     requirements: [
//       "Passport copy",
//       "Qatar ID",
//       "Passport size photo",
//       "Hotel booking confirmation",
//       "Flight itinerary",
//     ],
//     mainImage: "/images/visa/azerbaijan-city.jpg", // Local path for the main content image
//     headerImage: 'https://images.unsplash.com/photo-1548171097-b3c990a424e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTQ3NDl8MHwxfHNlYXJjaHwxfHxBemVyYmFpamFuJTIwYmFja2dyb3VuZHxlbnwwfHx8fDE3MjA2NzMxOTJ8MA&ixlib=rb-4.0.3&q=80&w=1920', // Local path or external URL for the header background
//   },
//   // Add more visa details here for other countries/services
// ];

// export function getVisaDetailsBySlug(slug) {
//   return allVisaDetails.find(visa => visa.slug === slug);
// }
